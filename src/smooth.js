// Smooth scroll, at the client's request (the kit's own default is the browser's scroll). Lenis eases the wheel and
// the trackpad but still moves the page's real scroll position, so the sticky steps (pinned-chapters) and the
// scroll-scrubbed moment (letters-assemble) read it as before. In-page links (#brief) glide too.
// Off under reduced motion; touch scrolling stays the phone's own. Loaded after the page, so the first JS stays small.
import 'lenis/dist/lenis.css'

export async function startSmoothScroll() {
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) return
  const { default: Lenis } = await import('lenis')
  window.lenis = new Lenis({ autoRaf: true, anchors: true, lerp: 0.1 })
}
