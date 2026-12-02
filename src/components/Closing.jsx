import { Arrow, Logo } from './shared.jsx'
import { MAIN_ACTION, MAIN_HREF, GITHUB_REPO, SOCIALS, SOCIAL } from './links.js'
import { SERVICES } from '../site.js'
import { CUSTOMERS_LINKED } from '../pages/customers.js'
import { SocialIcon } from './SocialIcons.jsx'

// footer.closing: row 1 the close (an h2 and the main button; on the contact page, which is the form itself,
// the other way to reach us), row 2 the dark directory: the name and what the company does, three link columns, legal.
const CALLS = {
  main: { h2: 'Start a project with Sentiment AI', lead: 'Tell us what you need built. We reply to every brief by email.', href: MAIN_HREF, label: MAIN_ACTION },
  linkedin: { h2: 'Prefer to message us?', lead: 'Write to Sentiment AI on LinkedIn instead of the form.', href: SOCIALS.linkedin, label: 'Message us on LinkedIn' },
}
export default function Closing({ call = 'main' }) {
  const c = CALLS[call]
  const cta = true
  return (
    <footer className={`footer closing footer--dark ground-inverse${cta ? '' : ' closing--links'}`} id="contact" aria-labelledby={cta ? 'close-h' : undefined} aria-label={cta ? undefined : 'Footer'}>
      <div className="wrap">
        {cta && (
          <div className="closing__cta">
            <div className="section-head--split">
              <div className="stack-4">
                <h2 id="close-h">{c.h2}</h2>
                <p className="t-lead">{c.lead}</p>
              </div>
              <a className={`btn ${call === 'main' ? 'btn--primary' : 'btn--secondary'}`} href={c.href}>{c.label}<Arrow /></a>
            </div>
          </div>
        )}
        <div className="closing__links">
          <div className="grid">
            <div className="span-4 stack-4">
              <Logo lazy />
              <p className="footer__lede">Custom software, apps for your hardware, mobile and web apps and AI, built end to end.</p>
              <address className="footer__address">910 Signet Hub, Akshar Chowk,<br />Vadodara, Gujarat, India</address>
            </div>
            <div className="span-3 start-6 footer__col">
              <h3>Services</h3>
              <ul>{SERVICES.map(s => <li key={s.id}><a href={s.path}>{s.name}</a></li>)}</ul>
            </div>
            <div className="span-2 footer__col">
              <h3>Company</h3>
              <ul><li><a href="/about/">About</a></li>{CUSTOMERS_LINKED && <li><a href="/customers/">Customers</a></li>}<li><a href={MAIN_HREF}>Contact</a></li><li><a href={GITHUB_REPO}>GitHub</a></li></ul>
            </div>
            <div className="span-2 footer__col">
              <h3>Follow</h3>
              <ul>{SOCIAL.map(([id, name]) => <li key={id}><a className="footer__social" href={SOCIALS[id]}><SocialIcon name={id} size={16} />{name}</a></li>)}</ul>
            </div>
          </div>
          <div className="footer__legal">
            <span>&copy; 2026 Sentiment AI</span>
            <span className="credits">Product names and logos are trademarks of their owners</span>
          </div>
        </div>
      </div>
    </footer>
  )
}
