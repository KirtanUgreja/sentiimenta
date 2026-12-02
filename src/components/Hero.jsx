import { Arrow } from './shared.jsx'
import { MAIN_ACTION, MAIN_HREF } from './links.js'
import { Figure } from './Figure.jsx'
import { FIGURES } from './links.js'

// The home hero: the words on the left with the company's three figures at the foot of the column (the kit's
// hero-facts), and on the right the Stack figure (hairline/stack.js) floating on the page's own ground, centred in
// the full-height column: one system in four layers, data, an AI model, the ERP and the app, which the pointer
// (or its tour, on a phone) spreads and picks.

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
            <HeroFacts />
          </div>
          <div className="hero-visual span-6 start-7 stack-hero__art">
            <Figure name="stack" className="hl--float" />
          </div>
        </div>
      </div>
    </section>
  )
}

// the company's own figures (FIGURES in links.js), as the kit's hero-facts row
export function HeroFacts() {
  return (
    <dl className="hero-facts">
      {FIGURES.map(([n, label]) => <div key={label}><dt>{label}</dt><dd>{n}</dd></div>)}
    </dl>
  )
}
