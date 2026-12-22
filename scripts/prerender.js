// Puts finished HTML and CSS into index.html so the page paints before JavaScript arrives.
import { readFileSync, writeFileSync, rmSync } from 'node:fs'
const { render } = await import('../dist-ssr/entry-server.js')
let html = readFileSync('dist/index.html', 'utf8')
html = html.replace(/<link rel="stylesheet"[^>]*href="\.\/([^"]+)">/, (_, f) => `<style>${readFileSync('dist/' + f, 'utf8')}</style>`)
writeFileSync('dist/index.html', html.replace('<!--app-->', () => render()))
rmSync('dist-ssr', { recursive: true })
