import { SOCIALS, SOCIAL } from './links.js'
import { SocialIcon } from './SocialIcons.jsx'

// faq: the page's split, every answer open; each page passes its own questions
export default function Faq({ items, lead = 'What people ask before they start a project.' }) {
  return (
    <section className="section" id="faq" aria-labelledby="faq-h">
      <div className="wrap">
        <div className="grid grid--top">
          <div className="span-5 stack-4">
            <h2 id="faq-h">Questions</h2>
            <p>{lead}</p>
            <p><a className="link" href={SOCIALS.linkedin}>Message us on LinkedIn</a></p>
            <Socials />
          </div>
          <div className="faq span-6 start-7">
            {items.map(([q, a]) => (
              <div className="faq__item" key={q}>
                <h3>{q}</h3>
                <p>{a}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

// the company's three profiles as icons (the FAQ and the contact page)
export function Socials() {
  return (
    <ul className="socials-row" aria-label="Sentllmenta AI elsewhere">
      {SOCIAL.map(([id, name]) => (
        <li key={id}>
          <a className={`social-tile social-tile--${id}`} href={SOCIALS[id]} aria-label={`Sentllmenta AI on ${name}`}>
            <SocialIcon name={id} size={24} />
          </a>
        </li>
      ))}
    </ul>
  )
}
