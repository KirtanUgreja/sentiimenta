import { Arrow } from '../components/shared.jsx'
import { MAIN_ACTION, MAIN_HREF, FIGURES } from '../components/links.js'
import { Plate } from '../components/Figure.jsx'
import { ProjectIcon } from '../components/ProjectIcons.jsx'
import { SERVICES } from '../site.js'
import { CUSTOMERS } from './customers.js'

// Our customers: who we have worked with and what each one got. Everything comes from ./customers.js: the hero's
// turntable (hairline/orbit.js, one block per project, read from the plate's data-hl-names) and one row per
// project. The company's figures (FIGURES, links.js) sit at the foot of the words and roll up (counter-rolls).
const SERVICE = Object.fromEntries(SERVICES.map(s => [s.id, s]))
const ORBIT = JSON.stringify(CUSTOMERS.map(c => [c.customer || c.name, c.shape || 'shop']))

// one card per project: its icon (or the customer's logo), who and what, what we built and the services it took
function CustomerRow({ c }) {
  const who = c.customer || c.name
  return (
    <li className="cust">
      <div className="cust__id">
        <span className="cust__mark" aria-hidden="true">
          {c.logo ? <img src={c.logo} alt="" width="32" height="32" loading="lazy" /> : <ProjectIcon shape={c.shape} />}
        </span>
        <div>
          <p className="cust__name">{who}</p>
          <p className="cust__meta">{[c.customer && c.name, c.category, c.industry, c.place, c.year].filter(Boolean).join(' · ')}</p>
        </div>
      </div>
      <p className="cust__built">{c.built}</p>
      {c.details?.length > 0 && <p className="cust__details">{c.details.join(' · ')}</p>}
      <ul className="cust__tags" aria-label={`What we provided: ${who}`}>
        {c.services.map(id => <li key={id}><a href={SERVICE[id].path}>{SERVICE[id].name}</a></li>)}
      </ul>
      {c.quote && (
        <blockquote className="cust__quote">
          <p>{c.quote.text}</p>
          <footer>{c.quote.who}, {c.quote.role}</footer>
        </blockquote>
      )}
    </li>
  )
}

// the grid's screens: two cards to a row on a desktop, three rows to a screen; on a phone, about three cards to
// a screen (a section is one screen or two)
const screens = { '--h': Math.ceil(CUSTOMERS.length / 2) <= 3 ? 1 : 2, '--hm': CUSTOMERS.length <= 2 ? 1 : 2 }

export default function Customers() {
  return (
    <>
      <section className="hero hero--plate hero--plate-right cust-hero" data-enter aria-labelledby="hero-h">
        <div className="wrap">
          <div className="hero-text hero-split grid plate-hero">
            <div className="hero-copy plate-hero__text">
              <h1 id="hero-h">Software and apps we built for our customers</h1>
              <p className="hero__lead">
                Shops, apps, portals and the systems behind them: what we have built, and the services each project took.
              </p>
              <div className="btn-row">
                <a className="btn btn--primary" href={MAIN_HREF}>{MAIN_ACTION}<Arrow /></a>
                <a className="btn btn--secondary" href="#customers">See the projects</a>
              </div>
              <dl className="hero-facts" data-moment="counter-rolls">
                {FIGURES.map(([n, label]) => <div key={label}><dt>{label}</dt><dd>{n}</dd></div>)}
              </dl>
            </div>
            <div className="hero-visual plate-hero__art">
              <Plate name="orbit" title={`Our projects · ${CUSTOMERS.length}`} names={ORBIT} spot />
            </div>
          </div>
        </div>
      </section>

      <section className="section" id="customers" style={screens} aria-labelledby="customers-h">
        <div className="wrap">
          <h2 id="customers-h">What we built for them</h2>
          <ol className="cust__list">
            {CUSTOMERS.map(c => <CustomerRow c={c} key={c.name} />)}
          </ol>
        </div>
      </section>
    </>
  )
}
