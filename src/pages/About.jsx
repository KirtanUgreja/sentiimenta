import { Arrow } from '../components/shared.jsx'
import { MAIN_ACTION, MAIN_HREF } from '../components/links.js'
import { Figure } from '../components/Figure.jsx'
import Statement from '../components/Statement.jsx'

const INDUSTRIES = [
  ['ui:factory', 'Manufacturing'], ['ui:truck', 'Logistics'], ['ui:heart-pulse', 'Healthcare'], ['ui:landmark', 'Finance'],
  ['ui:shopping-bag', 'Retail'], ['ui:megaphone', 'Marketing'], ['ui:graduation-cap', 'Education'], ['ui:wheat', 'Agriculture'],
  ['ui:zap', 'Energy'], ['ui:shield', 'Cybersecurity'], ['ui:clapperboard', 'Entertainment'],
]

const WAYS = [
  ['ui:users', 'One team for plan, build and support', 'The people who plan your project are the people who build it and support it after launch.'],
  ['ui:circle-check', 'Tests on every release', 'Each part is tested before it reaches your team, and the testing is never the part we cut.'],
  ['ui:calendar-check', 'Delivery in stages', 'We plan in stages, so that you use the first parts early and the whole project lands in less time than expected.'],
]

// the four services, each with its figure, linking to its page
const STRIP = [
  ['cabinet', 'Custom software', '/custom-software/'],
  ['forklift', 'Apps for hardware', '/hardware/'],
  ['phone', 'Mobile and web apps', '/apps/'],
  ['fit', 'AI and data', '/ai-data/'],
]

const icon = id => `/assets/icons/${id.replace(':', '-')}.svg`

export default function About() {
  return (
    <>
      <section className="hero hero--about" data-enter aria-labelledby="hero-h">
        <div className="wrap">
          <div className="hero-text about-hero">
            <div className="hero-copy about-hero__text">
              <h1 id="hero-h">Software and AI, built in Vadodara</h1>
              <p className="hero__lead">
                Sentllmenta AI builds custom software, apps for your hardware, mobile and web apps and AI for companies,
                and already works with clients in the United States.
              </p>
              <div className="btn-row">
                <a className="btn btn--primary" href={MAIN_HREF}>{MAIN_ACTION}<Arrow /></a>
              </div>
            </div>
            <ul className="about-strip" aria-label="What we build">
              {STRIP.map(([fig, name, href]) => (
                <li key={fig}>
                  <a href={href} className="about-strip__item">
                    <Figure name={fig} className="hl--mini" />
                    <span className="about-strip__name">{name}<Arrow /></span>
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section className="section" id="ways" aria-labelledby="ways-h">
        <div className="wrap">
          <div className="section-head"><h2 id="ways-h">Three rules for every software, app and AI project</h2></div>
          <ul className="grid build">
            {WAYS.map(([ic, title, text]) => (
              <li className="span-4 build__item" key={title}>
                <span className="ic-tile build__ic"><img data-icon={ic} src={icon(ic)} alt="" width="24" height="24" loading="lazy" /></span>
                <h3>{title}</h3>
                <p>{text}</p>
              </li>
            ))}
          </ul>
          <div className="grid grid--top about__lower">
            <div className="span-5 stack-4">
              <p className="t-label muted" id="industries-l">Industries</p>
              <p className="t-lead">We build software and apps for eleven industries so far, from factories and warehouses to clinics and classrooms.</p>
            </div>
            <ul className="span-6 start-7 industries" aria-labelledby="industries-l">
              {INDUSTRIES.map(([ic, name]) => (
                <li key={name}>
                  <span className="ic-tile"><img data-icon={ic} src={icon(ic)} alt="" width="20" height="20" loading="lazy" /></span>
                  {name}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <Statement h2="One team, start to finish" sub="Software, hardware apps, mobile apps and AI from the same people, so every part fits the next." />
    </>
  )
}
