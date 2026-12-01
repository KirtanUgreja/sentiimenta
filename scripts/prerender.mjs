// Writes each page's markup (from the SSR build in .ssr) into its dist HTML file, at the <!--app--> marker.
import { readFile, writeFile, rm } from 'node:fs/promises'
import { pathToFileURL } from 'node:url'
import { resolve } from 'node:path'
import { PAGES } from '../src/site.js'

const { render } = await import(pathToFileURL(resolve('.ssr/entry-server.js')).href)
for (const p of PAGES) {
  const file = resolve('dist', p.file)
  const html = await readFile(file, 'utf8')
  if (!html.includes('<!--app-->')) throw new Error(`prerender: no <!--app--> marker in ${file}`)
  await writeFile(file, html.replace('<!--app-->', render(p.id)))
}
await rm(resolve('.ssr'), { recursive: true, force: true })
console.log(`prerender: ${PAGES.length} pages written`)
