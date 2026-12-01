import { MAIN_ACTION, SOCIALS } from '../components/links.js'
import { Arrow, Html } from '../components/shared.jsx'
import { checklist } from '../components/mocks.js'
import { Socials } from '../components/Faq.jsx'

// The hero: the page's ask, liquid-type on its headline (the dealt moment), and what happens after a brief is
// sent, as a checklist that ticks its steps. The form is the section under it; it posts to the company's existing
// Formspree form (system.js sends it with fetch and shows the sent line only once Formspree answers).
const NEXT = {
  title: 'Your project brief',
  items: [['Brief sent', true], ['We read it and ask what we need to know', false], ['We reply by email with questions or a first plan', false], ['You get a quote before any work starts', false]],
}

export default function Contact() {
  return (
    <>
      <section className="hero contact-hero" data-enter aria-labelledby="hero-h">
        <div className="wrap">
          <div className="hero-text hero-split grid">
            <div className="hero-copy span-5" data-moment="liquid-type" data-moment-opts='{"strength": 0.8}'>
              <h1 id="hero-h" className="contact-hero__h1">{MAIN_ACTION}</h1>
              <p className="hero__lead">Tell us what you need built and what you use today. Our team in Vadodara, India replies to every brief by email.</p>
              <div className="btn-row"><a className="btn btn--primary" href="#brief">{MAIN_ACTION}<Arrow /></a></div>
            </div>
            <div className="hero-visual span-6 start-7 panel panel--flush pc-ground contact-hero__art" role="img"
              aria-label="What happens after you send a brief: we read it, reply by email with questions or a first plan, and send a quote before any work starts">
              <div className="stage"><Html className="at-rise fit contact-fit" html={checklist(NEXT)} /></div>
            </div>
          </div>
        </div>
      </section>
      <section className="section contact" id="brief" aria-labelledby="brief-h">
        <div className="wrap">
          <div className="grid grid--top">
            <div className="span-5 stack-4">
              <h2 id="brief-h">Your project brief</h2>
              <p className="t-lead">Name, email and a few lines about the project. We reply to every brief by email.</p>
              <p className="contact__else">Or message us on <a className="link" href={SOCIALS.linkedin}>LinkedIn</a>, Instagram or Facebook.</p>
              <Socials />
            </div>
            <form
              className="form span-6 start-7"
              action="https://formspree.io/f/xvgpknlo"
              method="post"
              data-endpoint="https://formspree.io/f/xvgpknlo"
              data-sent="Your project brief is in. We reply by email."
              noValidate
            >
              <div className="field">
                <label htmlFor="f-name">Name</label>
                <input id="f-name" name="name" type="text" autoComplete="name" required aria-describedby="f-name-err" />
                <p className="field__error" id="f-name-err" hidden>Write your name.</p>
              </div>
              <div className="field">
                <label htmlFor="f-email">Email</label>
                <input id="f-email" name="email" type="email" autoComplete="email" inputMode="email" required aria-describedby="f-email-err" />
                <p className="field__error" id="f-email-err" hidden>Write an email address with an @, like name@company.com.</p>
              </div>
              <div className="field">
                <label htmlFor="f-service">What you need</label>
                <select id="f-service" name="service" defaultValue="" required aria-describedby="f-service-err">
                  <option value="" disabled>Choose one</option>
                  <option>Custom software (ERP, CRM, factory)</option>
                  <option>An app for our hardware (forklift tablet, scanner, machine screen)</option>
                  <option>Mobile or web app</option>
                  <option>AI and data</option>
                  <option>Not sure yet</option>
                </select>
                <p className="field__error" id="f-service-err" hidden>Choose what you need, or Not sure yet.</p>
              </div>
              <div className="field">
                <label htmlFor="f-phone">Phone, if you prefer a call</label>
                <input id="f-phone" name="phone" type="tel" autoComplete="tel" inputMode="tel" aria-describedby="f-phone-err" />
                <p className="field__error" id="f-phone-err" hidden>Write a phone number with its country code.</p>
              </div>
              <div className="field field--full">
                <label htmlFor="f-brief">Your project</label>
                <textarea id="f-brief" name="message" rows="5" required aria-describedby="f-brief-err" />
                <p className="field__error" id="f-brief-err" hidden>Write a line or two about the project.</p>
              </div>
              <div className="btn-row"><button className="btn btn--primary" type="submit">{MAIN_ACTION}</button></div>
              <p className="form__status" role="status" data-form-status />
              <p className="t-small muted">We reply by email.</p>
            </form>
          </div>
        </div>
      </section>
    </>
  )
}
