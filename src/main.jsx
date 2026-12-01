import './styles/page.css'
import { startSmoothScroll } from './smooth.js'
import { startThemeToggle } from './theme.js'

// The kit's runtime: navigation sheet, form sending, hovers, the hero entrance, card loops, effects,
// diagrams and the two scroll moments. Plain files from public/assets, loaded in this order.
const kitScripts = ['/assets/system.js', '/assets/motion/motion.js', '/assets/layout/layout.js', '/assets/diagrams/mount.js']

// Hairline figures (hairline/host.js): the kernel and the host are classic scripts that share globals, so they
// load as script tags, in order, then the figures the page's slots name.
const classic = src => new Promise((resolve, reject) => {
  const s = document.createElement('script')
  s.src = src
  s.onload = resolve
  s.onerror = () => reject(new Error(`failed to load ${src}`))
  document.head.append(s)
})
async function loadFigures() {
  const names = [...new Set([...document.querySelectorAll('[data-hl-slot]')].map(el => el.dataset.hlSlot))]
  if (!names.length) return
  await classic('/assets/hairline/kernel.js')
  await classic('/assets/hairline/host.js')
  await Promise.all(names.map(n => classic(`/assets/hairline/${n}.js`)))
}

// a pinned word-highlight statement (src/components/Statement.jsx): the kit turns the last word when the text's
// bottom reaches "to" of the screen, so "to" is where that bottom sits once pinned (the nav, plus the text's place
// in its sticky box, plus its height). Set before system.js mounts the moments.
function pinHighlights() {
  if (innerWidth < 640) return
  for (const el of document.querySelectorAll('[data-wh-pin]')) {
    const box = el.querySelector('.statement-pin__in'), text = el.querySelector('.mo-wh__text')
    if (!box || !text) continue
    const nav = parseFloat(getComputedStyle(document.documentElement).getPropertyValue('--nav')) || 72
    const b = box.getBoundingClientRect(), t = text.getBoundingClientRect()
    const bottom = nav + (t.top - b.top) + t.height
    el.dataset.momentOpts = JSON.stringify({ from: 1, to: Math.min(0.98, +(bottom / innerHeight).toFixed(3)) })
  }
}

(async () => {
  // the build prerenders the page into index.html, so React only loads in dev
  if (!document.querySelector('body > main')) {
    const { renderPage } = await import('./render.jsx')
    renderPage(document.body.dataset.page)
  }
  startThemeToggle()
  pinHighlights()
  startSmoothScroll().catch(e => console.error('smooth scroll:', e))
  const figures = loadFigures().catch(e => console.error('hairline:', e))
  for (const src of kitScripts) {
    try { await import(/* @vite-ignore */ src) } catch (e) { console.error('kit:', src, e) }
  }
  await figures
})()
