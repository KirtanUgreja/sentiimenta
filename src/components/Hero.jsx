import { Arrow } from './shared.jsx'
import { MAIN_ACTION, MAIN_HREF } from './links.js'
import { Figure } from './Figure.jsx'

// The home hero: the words on the left, and on the right the Stack figure (hairline/stack.js) floating on the
// page's own ground: one system in four layers, data, an AI model, the ERP and the app, which the pointer
// (or its tour, on a phone) spreads and picks. The legend under the words lights the layer picked, from
// the figure's read-out (the slot's data-hl-active).
const LAYERS = [['app', 'The app your team taps'], ['erp', 'The ERP that runs the work'], ['ai model', 'The AI model that predicts'], ['data', 'The data under it all']]

export default function Hero() {
  return (
    <section className="hero hero--stack" data-enter aria-labelledby="hero-h">
      <div className="wrap">
        <div className="hero-text hero-split grid stack-hero">
          <div className="hero-copy span-5 stack-hero__text">
            <h1 id="hero-h">Software, apps and AI, built end to end</h1>
            <p className="hero__lead">
              We build ERP and CRM systems, apps for phones, tablets and the machines on your floor, and machine
              learning models, from the first plan to support after launch.
            </p>
            <div className="btn-row">
              <a className="btn btn--primary" href={MAIN_HREF}>{MAIN_ACTION}<Arrow /></a>
              <a className="btn btn--secondary" href="#services">See what we build</a>
            </div>
            <ol className="stack-legend" aria-label="The four layers we build">
              {LAYERS.map(([k, text], i) => (
                <li key={k} data-k={k}><span className="stack-legend__n">{String(4 - i).padStart(2, '0')}</span>{text}</li>
              ))}
            </ol>
          </div>
          <div className="hero-visual span-6 start-7 stack-hero__art">
            <Figure name="stack" className="hl--float" />
          </div>
        </div>
      </div>
    </section>
  )
}
