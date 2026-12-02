import { Logo } from './shared.jsx'
import { MAIN_ACTION, MAIN_HREF } from './links.js'
import { SERVICES } from '../site.js'
import { CUSTOMERS_LINKED } from '../pages/customers.js'

// nav-centre: the logo on the left line, the four services and About on the page axis, the main action
// on the right line, after the light/dark switch (src/theme.js). The current page is marked with aria-current.
export default function Nav({ page }) {
  const links = [...SERVICES.map(s => [s.id, s.path, s.short]), ...(CUSTOMERS_LINKED ? [['customers', '/customers/', 'Customers']] : []), ['about', '/about/', 'About']]
  return (
    <header className="nav nav--centre">
      <div className="wrap nav__bar">
        <a className="skip-link" href="#top">Skip to content</a>
        <Logo />
        <nav className="nav__links" aria-label="Main">
          {links.map(([id, href, label]) => (
            <div className="nav__item" key={id}>
              <a className="nav__link" href={href} aria-current={page === id ? 'page' : undefined}>{label}</a>
            </div>
          ))}
        </nav>
        <div className="nav__actions">
          <button className="theme-switch" type="button" data-theme-switch="" aria-label="Light mode" aria-pressed="false">
            <svg className="theme-switch__sun" width="18" height="18" viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="4.2" /><path d="M12 2.5v2.2M12 19.3v2.2M4.6 4.6l1.6 1.6M17.8 17.8l1.6 1.6M2.5 12h2.2M19.3 12h2.2M4.6 19.4l1.6-1.6M17.8 6.2l1.6-1.6" /></svg>
            <svg className="theme-switch__moon" width="18" height="18" viewBox="0 0 24 24" aria-hidden="true"><path d="M20.2 14.6A8.4 8.4 0 0 1 9.4 3.8a8.4 8.4 0 1 0 10.8 10.8z" /></svg>
          </button>
          <a className="btn btn--primary" href={MAIN_HREF} aria-current={page === 'contact' ? 'page' : undefined}>{MAIN_ACTION}</a>
        </div>
        <button className="nav__toggle" type="button" aria-expanded="false" aria-label="Menu">
          <svg width="18" height="18" viewBox="0 0 18 18" aria-hidden="true"><path d="M2 5h14M2 13h14" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" /></svg>
        </button>
      </div>
    </header>
  )
}
