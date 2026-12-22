const shapes = {
  pot: <><path d="M14 46h72q-4 36-36 36T14 46" fill="#3b0d24"/><ellipse cx="50" cy="46" rx="36" ry="10" fill="#c2441f"/><path d="M36 45l10-3m10 6l11-3" stroke="#9be07a" strokeWidth="4"/></>,
  rice: <><path d="M18 56q8-36 32-36t32 36" fill="#ffe7a3"/><path d="M36 38l6 3m14-9l5 4m4 12l6 2m-36 2l6-2" stroke="#d96b0b" strokeWidth="4"/><path d="M12 56h76q-10 26-38 26T12 56" fill="#3b0d24"/></>,
  grill: <><path d="M10 82L88 18M22 90L94 34" stroke="#6b4a3a" strokeWidth="4"/><path d="M30 66l14-12m10-8l14-12M44 73l12-10m10-7l12-10" stroke="#a63a16" strokeWidth="15"/></>,
  glass: <><path d="M28 24h44l-7 62H35z" fill="#fff6dc" stroke="#3b0d24" strokeWidth="4"/><path d="M33 40h34l-5 42H38z" fill="#e88aa0"/><path d="M55 40L68 8" stroke="#0b6b3a" strokeWidth="5"/></>,
}
// Placeholder artwork. A dish with a `photo` path in data.js shows the photo instead.
export default function Art({ dish, className }) {
  if (dish.photo) return <img src={dish.photo} alt={dish.name} width="200" height="200" loading="lazy" className={`object-cover ${className}`} />
  const kind = dish.category === 'Drinks' ? 'glass' : dish.name.includes('biryani') ? 'rice' : dish.category === 'BBQ' || dish.name.startsWith('BBQ') ? 'grill' : 'pot'
  return <svg viewBox="0 0 100 100" aria-hidden="true" strokeLinecap="round" fill="none" className={`bg-saffron/25 ${className}`}>{shapes[kind]}</svg>
}
