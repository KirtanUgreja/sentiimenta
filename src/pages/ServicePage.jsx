import { Arrow } from '../components/shared.jsx'
import { MAIN_ACTION, MAIN_HREF } from '../components/links.js'
import Faq from '../components/Faq.jsx'
import Statement from '../components/Statement.jsx'
import { Plate } from '../components/Figure.jsx'
import { Html } from '../components/shared.jsx'
import { productWindow, checklist } from '../components/mocks.js'

const iconFile = id => `/assets/icons/${id.replace(':', '-')}.svg`

export function Steps({ h2, steps, lead, timeline, plan }) {
  return (
    <section className="section" id="steps" aria-labelledby="steps-h">
      <div className="wrap">
        <div className="grid grid--top">
          <div className="span-5 stack-4">
            <h2 id="steps-h">{h2}</h2>
            {lead && <p className="t-lead">{lead}</p>}
            {timeline && (
              <div className="panel panel--flush pc-ground steps__panel">
                <div className="dg" data-diagram={JSON.stringify(timeline)} data-dg-still="" />
              </div>
            )}
            {plan && (
              <div className="panel panel--flush pc-ground steps__plan">
                <div className="stage"><Html className="at-rise fit plan-fit" html={checklist(plan)} /></div>
              </div>
            )}
          </div>
          <ol className="span-6 start-7 steps">
            {steps.map(([title, text, out], i) => (
              <li className="steps__item" key={title}>
                <span className="steps__n">{String(i + 1).padStart(2, '0')}</span>
                <div className="steps__body">
                  <h3>{title}</h3>
                  <p>{text}</p>
                  <p className="steps__out"><span className="t-label muted">You get</span> {out}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  )
}

// a service hero: the words and the service's figure (Figure.jsx) on a framed plate. Three layouts, so the
// pages don't repeat: 'right' (words left, plate right), 'left' (plate left, words right) and 'banner'
// (the headline across the top, the lead and a wide plate under it). `foot` sits under the plate's stage.
function Actions() {
  return (
    <div className="btn-row">
      <a className="btn btn--primary" href={MAIN_HREF}>{MAIN_ACTION}<Arrow /></a>
      <a className="btn btn--secondary" href="#build">See what we build</a>
    </div>
  )
}

// the h1, with its rotating word (word-rotate) when the page deals one
function Headline({ h1, rotate, className }) {
  if (!rotate) return <h1 id="hero-h" className={className}>{h1}</h1>
  const [before, after] = h1.split(rotate.word)
  return (
    <h1 id="hero-h" className={className}>
      {before}<span data-moment="word-rotate" data-moment-opts={JSON.stringify({ words: rotate.words, every: 2200 })}>{rotate.word}</span>{after}
    </h1>
  )
}

export function ServiceHero({ h1, lead, figure, layout = 'right', title, foot, moment, rotate, spot, children }) {
  const plate = <Plate name={figure} title={title} foot={foot} spot={spot} />
  const arrives = moment === 'headline-arrives' ? { 'data-moment': 'headline-arrives' } : {}
  if (layout === 'banner' || layout === 'banner-flip') {
    return (
      <section className={`hero hero--banner hero--${layout}`} data-enter aria-labelledby="hero-h">
        <div className="wrap">
          <div className="hero-text banner-hero" {...arrives}>
            <Headline h1={h1} rotate={rotate} className="banner-hero__h1" />
            <div className="banner-hero__row">
              <div className="hero-copy banner-hero__text">
                <p className="hero__lead">{lead}</p>
                <Actions />
                {children}
              </div>
              <div className="hero-visual banner-hero__art">{plate}</div>
            </div>
          </div>
        </div>
      </section>
    )
  }
  return (
    <section className={`hero hero--plate hero--plate-${layout}`} data-enter aria-labelledby="hero-h">
      <div className="wrap">
        <div className="hero-text hero-split grid plate-hero">
          <div className="hero-copy plate-hero__text" {...arrives}>
            <Headline h1={h1} rotate={rotate} />
            <p className="hero__lead">{lead}</p>
            <Actions />
            {children}
          </div>
          <div className="hero-visual plate-hero__art">{plate}</div>
        </div>
      </div>
    </section>
  )
}

export function Build({ h2, items, win, winLabel, aside }) {
  const list = (
    <ul className={`build${win || aside ? ' build--two' : ' grid'}`}>
      {items.map(([icon, title, text]) => (
        <li className={`build__item${win || aside ? '' : ' span-4'}`} key={title}>
          <span className="ic-tile build__ic"><img data-icon={icon} src={iconFile(icon)} alt="" width="24" height="24" loading="lazy" /></span>
          <h3>{title}</h3>
          <p>{text}</p>
        </li>
      ))}
    </ul>
  )
  if (!win && !aside) {
    return (
      <section className="section" id="build" aria-labelledby="build-h">
        <div className="wrap">
          <div className="section-head"><h2 id="build-h">{h2}</h2></div>
          {list}
        </div>
      </section>
    )
  }
  return (
    <section className="section" id="build" aria-labelledby="build-h">
      <div className="wrap">
        <div className="grid grid--top">
          <div className="span-6 build__words">
            <h2 id="build-h">{h2}</h2>
            {list}
          </div>
          {aside || (
            <div className="span-6 start-7 panel panel--flush pc-ground build__panel" role="img" aria-label={winLabel}>
              <div className="stage stage--fade-br"><Html className="at-corner build__win" html={productWindow(win)} /></div>
            </div>
          )}
        </div>
      </div>
    </section>
  )
}

// a service page: hero with the service's figure, what we build, how a project runs, questions
export default function ServicePage({ s }) {
  return (
    <>
      <ServiceHero h1={s.h1} lead={s.lead} figure={s.figure} layout={s.layout} spot={s.spot} />
      <Build h2={s.buildH2} items={s.build} win={s.win} winLabel={`A sample ${s.win.app} screen: ${s.win.view.toLowerCase()}, each row worked through in turn`} />
      {s.statement && <Statement {...s.statement} />}
      <Steps h2={s.stepsH2} steps={s.steps} plan={s.plan} />
      <Faq items={s.faq} />
    </>
  )
}
