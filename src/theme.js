// Light mode, with dark the default: <html data-theme="light"> swaps the palette tokens (page.template.html).
// The choice is kept in localStorage, and a line in <head> applies it before the first paint, so a light page never
// flashes dark. The pages are prerendered (no React in production), so the switch is a plain click listener.
export function startThemeToggle() {
  const root = document.documentElement
  const sync = () => {
    const light = root.dataset.theme === 'light'
    root.dataset.tone = light ? 'light' : 'dark' // the kit's footer rule reads it; system.js only sets it at load
    for (const b of document.querySelectorAll('[data-theme-toggle]')) b.setAttribute('aria-pressed', String(light))
  }
  document.addEventListener('click', e => {
    if (!e.target.closest('[data-theme-toggle]')) return
    root.classList.add('theme-fade')
    if (root.dataset.theme === 'light') delete root.dataset.theme
    else root.dataset.theme = 'light'
    try { localStorage.setItem('theme', root.dataset.theme || 'dark') } catch { /* private mode: this visit only */ }
    sync()
    setTimeout(() => root.classList.remove('theme-fade'), 450)
  })
  sync()
}
