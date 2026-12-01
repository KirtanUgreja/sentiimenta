// Kit fragments (assets/ui/window, assets/ui/checklist) rewritten to each service's own work, as HTML for
// <Html>. system.js starts each [data-ui] fragment: the window works its open rows (Queued, then Running,
// then Done), the checklist ticks its next step. Sample data: the company has no case studies to show yet.

const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;')
const icon = (id) => `<img class="ui-brand" src="/assets/icons/${id}.svg" alt="" width="14" height="14">`
const NAV_ICON = '<svg class="ui-icon" viewBox="0 0 16 16"><path d="M2.5 9h3l1 1.5h3l1-1.5h3"/><path d="M2.5 9 4 3.5h8L13.5 9v3.5h-11z"/></svg>'

// a product window: { brand, app, view, words: [open, work, done], nav: [[label, count]], label, tags, cols, rows }
// rows: [code, tone, who, sub, status ('open' | 'done' | 'you' | text), age]
export function productWindow(w) {
  const [open, work, done] = w.words
  const st = (s) => (s === 'open' ? ['', open] : s === 'done' ? [' is-done', done] : s === 'you' ? [' is-you', w.you] : ['', s])
  return `<div class="ui ui-panel ui-win" data-ui="window" data-open="${esc(open)}" data-work="${esc(work)}" data-done="${esc(done)}">
  <div class="ui-win__bar">
    <span class="ui-dots" aria-hidden="true"><i></i><i></i><i></i></span>
    <span class="ui-win__crumb">${icon(w.brand)}${esc(w.app)} <i>/</i> <b>${esc(w.view)}</b></span>
    <span class="ui-spacer"></span>
    <span class="ui-win__search" aria-hidden="true"><svg class="ui-icon" viewBox="0 0 16 16"><circle cx="7" cy="7" r="4.5"/><path d="m10.5 10.5 3 3"/></svg><span class="ui-win__ph">Search</span><span class="ui-kbd">/</span></span>
  </div>
  <div class="ui-win__body">
    <nav class="ui-win__side" aria-hidden="true">
      ${w.nav.map(([l, n], i) => `<span class="ui-win__nav${i === 0 ? ' is-on' : ''}">${NAV_ICON}${esc(l)}${n ? `<em>${n}</em>` : ''}</span>`).join('')}
      <span class="ui-win__label">${esc(w.label)}</span>
      ${w.tags.map((t) => `<span class="ui-win__nav"><span class="ui-win__hash">#</span>${esc(t)}</span>`).join('')}
    </nav>
    <div class="ui-win__main">
      <div class="ui-win__cols" aria-hidden="true">${w.cols.map((c) => `<span>${esc(c)}</span>`).join('')}</div>
      <ul class="ui-win__rows">
        ${w.rows.map(([code, tone, who, sub, s, age]) => { const [cls, text] = st(s); return `<li class="ui-win__row" data-row><span class="ui-avatar" data-tone="${tone}">${esc(code)}</span><span class="ui-win__who">${esc(who)}</span><span class="ui-win__sub">${esc(sub)}</span><span class="ui-win__st${cls}" data-st>${esc(text)}</span><span class="ui-win__age">${esc(age)}</span></li>` }).join('\n        ')}
      </ul>
    </div>
  </div>
</div>`
}

// a checklist: { title, items: [[label, done]] }
const TICK = '<span class="ui-check__box"><svg viewBox="0 0 16 16"><path d="m4.5 8.2 2.3 2.3 4.7-5"/></svg></span>'
export function checklist(c) {
  const n = c.items.filter(([, d]) => d).length
  return `<div class="ui ui-panel ui-checks" data-ui="checklist">
  <div class="ui-checks__head"><div class="ui-title">${esc(c.title)}</div><span class="ui-spacer"></span><div class="ui-meta" data-checks-count>${n} of ${c.items.length}</div></div>
  <div class="ui-checks__bar"><i data-checks-bar style="--k:${(n / c.items.length).toFixed(2)}"></i></div>
  <ul class="ui-checks__list">
    ${c.items.map(([l, d]) => `<li class="ui-check${d ? ' is-done' : ''}">${TICK}<span class="ui-check__label">${esc(l)}</span></li>`).join('\n    ')}
  </ul>
</div>`
}
