import { Arrow, Html } from '../components/shared.jsx'
import { MAIN_ACTION, MAIN_HREF } from '../components/links.js'
import { productWindow } from '../components/mocks.js'
import { SERVICES } from '../site.js'
import { CUSTOMERS } from './customers.js'

// Our customers: who we have worked with and what each one got. Everything comes from ./customers.js: the hero's
// project list (the kit's window fragment), the counts (counter-rolls, the dealt moment) and one row per customer.
const SERVICE = Object.fromEntries(SERVICES.map(s => [s.id, s]))
const initials = name => name.split(/\s+/).filter(Boolean).slice(0, 2).map(w => w[0].toUpperCase()).join('')
const uniq = list => [...new Set(list)]

const industries = uniq(CUSTOMERS.map(c => c.industry))
const countries = uniq(CUSTOMERS.map(c => c.country))
// a country's name in a sentence: "the United States", "the Netherlands", "India"
const inSentence = c => (/^(United|Netherlands|Philippines)/.test(c) ? `the ${c}` : c)
const listed = list => (list.length < 2 ? list.join('') : `${list.slice(0, -1).join(', ')} and ${list[list.length - 1]}`)

const WIN = {
  brand: 'ui-handshake', app: 'Sentiment AI', view: 'Customers', words: ['', '', ''],
  nav: [['Customers', CUSTOMERS.length], ['Industries', industries.length], ['Countries', countries.length], ['Services', SERVICES.length]],
  label: 'Services', tags: SERVICES.map(s => s.short),
  cols: ['Customer', 'Services', 'Industry', 'Year'],
  rows: CUSTOMERS.map((c, i) => [initials(c.name), (i % 5) + 1, c.name, c.services.map(id => SERVICE[id].short).join(' + '), c.industry, String(c.year)]),
}

const STATS = [
  [CUSTOMERS.length, CUSTOMERS.length === 1 ? 'customer' : 'customers'],
  [industries.length, industries.length === 1 ? 'industry' : 'industries'],
  [countries.length, countries.length === 1 ? 'country' : 'countries'],
]

// one row per customer: who they are | what we built and the services it took
function CustomerRow({ c }) {
  return (
    <li className="cust grid">
      <div className="cust__id span-5">
        <span className="cust__mark" aria-hidden="true">
          {c.logo ? <img src={c.logo} alt="" width="32" height="32" loading="lazy" /> : initials(c.name)}
        </span>
        <div>
          <p className="cust__name">{c.name}</p>
          <p className="cust__meta">{c.industry} · {c.place} · {c.year}</p>
        </div>
      </div>
      <div className="cust__what span-6 start-7">
        <p className="cust__built">{c.built}</p>
        <p className="cust__details">{c.details.join(' · ')}</p>
        <ul className="cust__tags" aria-label={`What we provided to ${c.name}`}>
          {c.services.map(id => <li key={id}><a href={SERVICE[id].path}>{SERVICE[id].name}</a></li>)}
        </ul>
        {c.quote && (
          <blockquote className="cust__quote">
            <p>{c.quote.text}</p>
            <footer>{c.quote.who}, {c.quote.role}</footer>
          </blockquote>
        )}
      </div>
    </li>
  )
}

// the list's screens: about four rows to a desktop screen and two to a phone's (a section is one screen or two)
const screens = { '--h': CUSTOMERS.length <= 4 ? 1 : 2, '--hm': CUSTOMERS.length <= 2 ? 1 : 2 }

export default function Customers() {
  return (
    <>
      <section className="hero hero--split" data-enter aria-labelledby="hero-h">
        <div className="wrap">
          <div className="hero-text hero-split grid">
            <div className="hero-copy span-5">
              <h1 id="hero-h">Our customers</h1>
              <p className="hero__lead">
                Companies in {listed(countries.map(inSentence))} that we have built ERP systems, hardware apps, mobile apps and AI
                models for, and what each one got.
              </p>
              <div className="btn-row">
                <a className="btn btn--primary" href={MAIN_HREF}>{MAIN_ACTION}<Arrow /></a>
              </div>
            </div>
            <div className="hero-visual span-6 start-7 panel panel--flush pc-ground cust-hero__art" role="img"
              aria-label={`Our customer projects: ${CUSTOMERS.map(c => `${c.name}, ${c.services.map(id => SERVICE[id].name).join(' and ')}`).join('; ')}`}>
              <div className="stage stage--fade-br"><Html className="at-corner build__win" html={productWindow(WIN)} /></div>
            </div>
          </div>
        </div>
      </section>

      <section className="section" id="customers" style={screens} aria-labelledby="customers-h">
        <div className="wrap">
          <div className="grid grid--top cust__head-row">
            <h2 id="customers-h" className="span-5">Our customers and their projects</h2>
            <div className="span-6 start-7 grid cust__stats" data-moment="counter-rolls">
              {STATS.map(([n, label]) => (
                <div className="span-2" key={label}><p className="t-stat">{n}</p><p className="t-small muted">{label}</p></div>
              ))}
            </div>
          </div>
          <ol className="cust__list">
            {CUSTOMERS.map(c => <CustomerRow c={c} key={c.name} />)}
          </ol>
        </div>
      </section>
    </>
  )
}
