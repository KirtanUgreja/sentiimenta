import { renderToStaticMarkup } from 'react-dom/server'
import App from './App.jsx'

// build only: one page as static markup, written into its dist file by scripts/prerender.mjs
export const render = page => renderToStaticMarkup(<App page={page} />)
