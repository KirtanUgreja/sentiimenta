// the drawn arrow the primary button carries (system.md, Radius and buttons)
export function Arrow() {
  return (
    <svg className="m-arrow" viewBox="0 0 12 12" aria-hidden="true">
      <path className="m-arrow__stem" d="M1 6h8" />
      <path className="m-arrow__head" d="M4.5 2.5 8 6l-3.5 3.5" />
    </svg>
  )
}

// the client's own mark (the red S of the logo) beside the name in the display face
export function Logo({ lazy = false }) {
  return (
    <a className="nav__logo" href="/">
      <img src="/img/sentllmenta-mark.png" alt="" width="24" height="24" loading={lazy ? 'lazy' : undefined} />
      <span className="nav__name">Sentllmenta AI</span>
    </a>
  )
}

// a kit fragment pasted as HTML (assets/ui/<name>/fragment.html, rewritten to the client's work)
export function Html({ as: Tag = 'div', html, ...rest }) {
  return <Tag {...rest} dangerouslySetInnerHTML={{ __html: html }} />
}
