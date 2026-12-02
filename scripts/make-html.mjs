// Writes one HTML file per page (src/site.js) from page.template.html, and copies the Hairline kernel, host
// and figures from hairline/ to public/assets/hairline. Runs before dev and build.
import { readFile, writeFile, mkdir, copyFile } from 'node:fs/promises'
import { dirname } from 'node:path'
import { PAGES } from '../src/site.js'

const esc = s => s.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;')
const template = await readFile('page.template.html', 'utf8')

for (const p of PAGES) {
  const preload = p.moments.length
    ? ['/assets/moments/moments.js', '/assets/moments/lib.js', ...p.moments.map(m => `/assets/moments/${m}/moment.js`)]
        .map(h => `<link rel="modulepreload" href="${h}">`).join('\n')
    : ''
  const html = template
    .replaceAll('%TITLE%', esc(p.title))
    .replaceAll('%DESC%', esc(p.description))
    .replaceAll('%PAGE%', p.id)
    .replace('%PRELOAD%', preload)
    .replace('%ROBOTS%', p.noindex ? '<meta name="robots" content="noindex">' : '')
  await mkdir(dirname(p.file), { recursive: true })
  await writeFile(p.file, html)
}
// Hairline: the kernel and the host as they are; each figure wrapped in its own function, since a figure
// file declares its names at the top level and a page may hold several figures
export const FIGURES = ['stack', 'cabinet', 'forklift', 'phone', 'fit', 'orbit']
await mkdir('public/assets/hairline', { recursive: true })
await copyFile('hairline/kernel.js', 'public/assets/hairline/kernel.js')
await copyFile('hairline/host.js', 'public/assets/hairline/host.js')
for (const f of FIGURES) {
  const src = await readFile(`hairline/${f}.js`, 'utf8')
  await writeFile(`public/assets/hairline/${f}.js`, `(() => {\n${src}\n})();\n`)
}

console.log(`make-html: ${PAGES.length} pages written, ${FIGURES.length} figures copied`)
