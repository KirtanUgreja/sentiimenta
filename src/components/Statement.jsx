import { Html } from './shared.jsx'

// The page's one statement. From 640px its section is two screens and the text pinned 14vh under the nav
// (position: sticky, .statement-pin): the effect runs over the whole approach, done as the text locks in place,
// then it holds a screen and leaves. Phones show the statement as written.
// - letters-assemble (default): set very large, its letters fly into the line. The kit's letters land at 0.7 of
//   its scrub, so to -0.05: about twice the kit's scroll.
// - word-highlight (kind 'highlight'): 12 to 40 words turn from grey to ink one by one. The kit measures the text
//   itself, which stops moving once pinned, so src/main.jsx sets its "to" in the browser before the kit mounts:
//   the last word turns as the text pins.
export default function Statement({
  kind = 'letters',
  h2 = 'Done before the deadline',
  sub = 'We deliver projects in less time than expected, and the testing is never the part we cut.',
  text,
}) {
  if (kind === 'highlight') {
    return (
      <section className="section statement-pin statement-hl" id="statement" data-moment="word-highlight"
        data-moment-opts='{"from": 1, "to": 0.75}' data-wh-pin="" aria-label="What the system changes">
        <div className="wrap statement-pin__in"><Html as="p" className="mo-wh__text" html={text} /></div>
      </section>
    )
  }
  return (
    <section className="section statement-pin" id="statement" data-moment="letters-assemble"
      data-moment-opts='{"from": 1, "to": -0.05}' aria-labelledby="statement-h">
      <div className="wrap statement-pin__in">
        <h2 id="statement-h" className="mo-la__type">{h2}</h2>
        <p className="mo-la__sub">{sub}</p>
      </div>
    </section>
  )
}
