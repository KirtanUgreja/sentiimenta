import Hero from '../components/Hero.jsx'
import Statement from '../components/Statement.jsx'
import Faq from '../components/Faq.jsx'
import { Steps } from './ServicePage.jsx'
import { Figure } from '../components/Figure.jsx'

// The four services as cards, each with its page's figure (hairline/*.js) playing its tour on a dark panel,
// and a link to the page.
const CARDS = [
  ['custom-software', 'cabinet', 'ERP, CRM and factory software', 'One system for orders, stock, production, sales and accounts, made around how your office or plant works.', 'See custom software'],
  ['hardware', 'forklift', 'Apps for your hardware', 'Apps for the tablet on a forklift, the handheld scanner and the touch screen beside a machine, linked to your ERP.', 'See apps for hardware'],
  ['apps', 'phone', 'Mobile and web apps', 'Android, iOS and web apps for your customers and staff, with the admin panel and the API behind them.', 'See mobile and web apps'],
  ['ai-data', 'fit', 'AI and data', 'Models that predict and sort, analysis of your own records, and LLM tools that answer questions about your data.', 'See AI and data'],
]

const STEPS = [
  ['A written plan', 'We study how your team works today and write down what the system must do.', 'A written plan and a quote'],
  ['The software, built in stages', 'We build one part at a time, and you try each part as it is finished.', 'Working parts to test'],
  ['Tests on your data', 'Every part is tested before it reaches your team, on your own data where we can.', 'A tested release'],
  ['Launch and support for your team', 'We set it up, train your staff and stay on for fixes and changes.', 'Training and support'],
]

const FAQ = [
  ['Do you publish prices?', 'No. Every project gets its own quote, and you have it before any work starts.'],
  ['Can one team build the ERP, the apps and the AI model?', 'Yes. That is the point of Sentllmenta AI: one team plans and builds every part, so the parts fit together.'],
  ['Where is Sentllmenta AI based?', 'Vadodara, India. We already work with clients in the United States and take projects from other countries too.'],
  ['What goes in a project brief?', 'What you need built, who will use it, what you use today and any date you are working to.'],
]

export default function Home() {
  return (
    <>
      <Hero />

      <section className="section" id="services" style={{ '--hm': 2 }} aria-labelledby="services-h">
        <div className="wrap">
          <div className="section-head">
            <h2 id="services-h">Four kinds of projects, one team</h2>
          </div>
          <div className="grid svc-cards">
            {CARDS.map(([id, fig, title, text, link]) => (
              <article className="card card--row" key={id}>
                <h3>{title}</h3>
                <p>{text}</p>
                <p><a className="link" href={`/${id}/`}>{link}</a></p>
                <div className="panel panel--flush hl-ground">
                  <Figure name={fig} className="hl--card" />
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <Steps
        h2="Four steps from plan to launch"
        lead="An ERP, a forklift tablet app or a model: each project runs in the same four steps, with the same team from the first meeting to support after launch."
        steps={STEPS}
      />
      <Statement />
      <Faq items={FAQ} />
    </>
  )
}
