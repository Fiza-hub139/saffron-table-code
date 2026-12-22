import { useEffect, useState } from 'react'
import Art from './Art'
import { CATEGORIES, MENU, PHONE, POPULAR, waUrl } from './data'

const rs = (n) => `Rs ${n.toLocaleString('en-US')}`
const green = 'flex min-h-12 items-center justify-center rounded-full bg-leaf px-6 text-center text-lg font-bold text-white'
const field = 'mt-1 w-full rounded-lg border-2 border-ink/50 bg-white p-3 text-base'
const round = 'size-11 rounded-full border-2 border-plum text-2xl leading-none'

export default function App() {
  const [filter, setFilter] = useState('All')
  const [query, setQuery] = useState('')
  const [cart, setCart] = useState({})
  const [mode, setMode] = useState('Delivery')
  const [info, setInfo] = useState({ name: '', address: '', note: '' })
  const [error, setError] = useState('')
  const [open, setOpen] = useState(null)
  const [sort, setSort] = useState('menu')
  const [last, setLast] = useState(null)
  const [ready, setReady] = useState(false)

  useEffect(() => {
    try { setCart(JSON.parse(localStorage.getItem('cart')) || {}) } catch {}
    try { setLast(JSON.parse(localStorage.getItem('last'))) } catch {}
    const hour = Number(new Intl.DateTimeFormat('en-GB', { hour: '2-digit', hourCycle: 'h23', timeZone: 'Asia/Karachi' }).format(new Date()))
    setOpen(hour >= 12)
    setReady(true)
  }, [])
  useEffect(() => {
    if (ready) try { localStorage.setItem('cart', JSON.stringify(cart)) } catch {}
  }, [cart, ready])

  const items = MENU.filter((i) => (filter === 'All' || i.category === filter) && `${i.name} ${i.note}`.toLowerCase().includes(query.trim().toLowerCase()))
  if (sort !== 'menu') items.sort((a, b) => (sort === 'low' ? a.price - b.price : b.price - a.price))
  const sheet = (show) => document.getElementById('order')[show ? 'showModal' : 'close']()
  const lines = MENU.filter((i) => cart[i.name] > 0)
  const count = lines.reduce((s, i) => s + cart[i.name], 0)
  const total = lines.reduce((s, i) => s + cart[i.name] * i.price, 0)
  const change = (name, by) => setCart((c) => ({ ...c, [name]: Math.min(20, Math.max(0, (c[name] || 0) + by)) }))

  const message = [
    'Assalam o alaikum Saffron Table, my order:',
    ...lines.map((i) => `${cart[i.name]} x ${i.name} = ${rs(cart[i.name] * i.price)}`),
    `Food total: ${rs(total)}`,
    mode,
    info.name && `Name: ${info.name}`,
    mode === 'Delivery' && `Address: ${info.address}`,
    info.note && `Note: ${info.note}`,
  ].filter(Boolean).join('\n')

  const send = (e) => {
    if (mode === 'Delivery' && !info.address.trim()) {
      e.preventDefault()
      setError('Add your delivery address, or choose Pickup.')
      document.getElementById('address').focus()
    } else {
      setLast(cart)
      try { localStorage.setItem('last', JSON.stringify(cart)) } catch {}
    }
  }
  const input = (key, label, id = key) => (
    <label className="mt-3 block font-semibold">{label}
      <input id={id} className={field} value={info[key]} onChange={(e) => { setInfo({ ...info, [key]: e.target.value }); setError('') }} />
    </label>
  )

  return (
    <>
      <a href="#menu" className="sr-only focus:not-sr-only focus:block focus:bg-white focus:p-3">Skip to menu</a>
      <header className="rounded-b-[2rem] bg-plum bg-[radial-gradient(circle_at_85%_20%,#8a2a3d,transparent_55%)] text-rice">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-6 px-5 py-8 md:py-16">
          <div>
            <p className="font-display text-xl text-saffron">Saffron Table</p>
            <img src="./karahi.svg" width="320" height="220" alt="" className="my-3 h-auto w-44 md:hidden" />
            <h1 className="mt-2 font-display text-4xl leading-tight md:text-6xl">Karahi and BBQ, hot from Gujranwala</h1>
            <p className="mt-4 text-lg">
              {open !== null && <strong className="mr-2 inline-block rounded-full bg-saffron px-3 text-plum">{open ? 'Open now' : 'Closed now'}</strong>}
              Daily, 12 noon to midnight
            </p>
            <a href="#menu" className="mt-5 inline-block rounded-full border-2 border-saffron px-6 py-3 font-bold">Choose your food</a>
          </div>
          <img src="./karahi.svg" width="320" height="220" alt="Illustration of a steaming karahi" className="hidden h-auto w-96 md:block" />
        </div>
      </header>
      <main className="mx-auto max-w-6xl px-5">
        <div>
          <section id="menu" aria-labelledby="menu-title" className="py-8">
            <h2 id="menu-title" className="font-display text-3xl text-plum">Menu</h2>
            <label className="mt-3 block font-semibold">Search dishes
              <input type="search" className={field} value={query} onChange={(e) => setQuery(e.target.value)} />
            </label>
            <label className="mt-3 block font-semibold">Sort by
              <select className={field} value={sort} onChange={(e) => setSort(e.target.value)}>
                <option value="menu">Menu order</option><option value="low">Price: low to high</option><option value="high">Price: high to low</option>
              </select>
            </label>
            <div role="group" aria-label="Filter menu" className="sticky top-0 z-10 flex gap-1 overflow-x-auto bg-rice py-2 px-1">
              {CATEGORIES.map((c) => (
                <button key={c} type="button" aria-pressed={filter === c} onClick={() => setFilter(c)}
                  className="min-h-11 flex-1 px-2 rounded-full border-2 border-plum font-semibold text-plum aria-pressed:bg-plum aria-pressed:text-white">{c}</button>
              ))}
            </div>
            <p className="sr-only" role="status">{items.length} dishes shown</p>
            {!items.length && <p className="py-6">No dishes match. <button type="button" className="min-h-11 font-bold underline" onClick={() => { setQuery(''); setFilter('All') }}>Show all dishes</button></p>}
            <ul className="grid gap-3 md:grid-cols-2 lg:grid-cols-3">
              {items.map((i) => (
                <li key={i.name} className={`flex gap-3 rounded-2xl border-2 p-3 ${cart[i.name] ? 'border-saffron' : 'border-plum/15'}`}>
                  <Art dish={i} className="size-20 shrink-0 rounded-xl" />
                  <div className="min-w-0 flex-1">
                  <h3 className="text-lg font-semibold">{i.name}
                    {POPULAR.includes(i.name) && <span className="ml-2 inline-block rounded bg-saffron/30 px-2 text-sm">Popular</span>}
                  </h3>
                  <p className="text-sm text-ink/75">{i.note}</p>
                  <div className="mt-2 flex flex-wrap items-center justify-between gap-2">
                    <p className="text-xl font-bold tabular-nums text-plum">{rs(i.price)}</p>
                    <div className="flex items-center gap-3">
                      {cart[i.name] > 0 && <>
                        <button type="button" className={round} aria-label={`Remove one ${i.name}`} onClick={() => change(i.name, -1)}>−</button>
                        <span className="w-5 text-center text-lg font-bold">{cart[i.name]}</span>
                      </>}
                      <button type="button" className={`${round} bg-plum text-white`} aria-label={`Add ${i.name}`} onClick={() => change(i.name, 1)}>+</button>
                    </div>
                  </div>
                  </div>
                </li>
              ))}
            </ul>
          </section>
          <dialog id="order" aria-labelledby="order-title" className="mx-auto mt-auto mb-0 max-h-[85dvh] w-full max-w-lg overflow-y-auto rounded-t-3xl bg-rice p-5 text-ink backdrop:bg-black/60 md:my-auto md:rounded-3xl">
            <button type="button" className="float-right min-h-11 font-bold underline" onClick={() => sheet(false)}>Close</button>
            <h2 id="order-title" className="font-display text-3xl text-plum">Your order</h2>
            <p role="status" className="sr-only">{count} items, {rs(total)}</p>
            {!count ? <>
              <p className="my-4">Tap + on a dish to add it here, or message us directly.</p>
              <a href={waUrl()} className={green}>Order on WhatsApp</a>
              {last && <button type="button" className="mt-3 min-h-11 font-bold underline" onClick={() => setCart(last)}>Repeat my last order</button>}
            </> : <>
              <ul className="mt-3">
                {lines.map((i) => <li key={i.name} className="flex justify-between gap-3 py-1"><span>{cart[i.name]} × {i.name}</span><span className="shrink-0">{rs(cart[i.name] * i.price)}</span></li>)}
              </ul>
              <p className="flex justify-between border-t-2 border-plum py-2 text-xl font-bold"><span>Food total</span><span>{rs(total)}</span></p>
              <button type="button" className="min-h-11 underline" onClick={() => setCart({})}>Clear order</button>
              <fieldset className="mt-2 flex gap-6">
                <legend className="font-semibold">How will you get it?</legend>
                {['Delivery', 'Pickup'].map((m) => <label key={m} className="flex min-h-11 items-center gap-2"><input type="radio" name="mode" className="size-5 accent-plum" checked={mode === m} onChange={() => { setMode(m); setError('') }} />{m}</label>)}
              </fieldset>
              {input('name', 'Your name (optional)')}
              {mode === 'Delivery' && input('address', 'Delivery address')}
              {input('note', 'Note, such as less spicy (optional)')}
              <p role="alert" className="my-2 font-semibold text-red-800">{error}</p>
              <a href={waUrl(message)} onClick={send} className={green}>Order on WhatsApp</a>
              <p className="mt-2 text-sm">Delivery charges and time are confirmed in the chat.</p>
            </>}
          </dialog>
        </div>
        <section aria-labelledby="visit-title" className="border-t-4 border-saffron py-10">
          <h2 id="visit-title" className="font-display text-3xl text-plum">Timings and location</h2>
          <p className="mt-3 text-lg">Monday to Sunday, 12:00 pm to 12:00 am</p>
          <address className="text-lg not-italic">GT Road, Model Town, Gujranwala (sample address)<br />
            <a className="inline-block py-3 font-semibold text-plum underline" href="https://www.google.com/maps/search/?api=1&query=Model+Town+Gujranwala">Open area in Google Maps</a><br />
            <a className="inline-block py-2 underline" href={`tel:+${PHONE}`}>Call +92 300 0000000</a>
          </address>
        </section>
      </main>
      <footer className="px-5 pb-40 pt-6 text-center text-sm">Saffron Table is a sample business. Prices are examples.</footer>
      <div className="fixed inset-x-0 bottom-0 z-20 mx-auto max-w-lg bg-rice px-4 pt-3 pb-[calc(0.75rem+env(safe-area-inset-bottom))] md:rounded-t-3xl">
        {count ? <button type="button" onClick={() => sheet(true)} className={`${green} w-full`}>View order ({count}), {rs(total)}</button>
          : <a href={waUrl()} className={green}>Order on WhatsApp</a>}
        {!count && last && <button type="button" className="min-h-11 w-full font-bold underline" onClick={() => { setCart(last); sheet(true) }}>Repeat my last order</button>}
      </div>
    </>
  )
}
