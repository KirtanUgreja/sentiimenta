import { createRoot } from 'react-dom/client'
import { flushSync } from 'react-dom'
import App from './App.jsx'

// dev only (the build prerenders every page). Renders straight into <body>, since the kit's checks and
// scripts expect header.nav, main and footer.closing as body's own children, and synchronously, so the
// markup exists before the kit's scripts look for it.
export function renderPage(page) {
  const root = createRoot(document.body)
  flushSync(() => root.render(<App page={page} />))
}
