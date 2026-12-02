// Our customers: one entry per customer, in the order the page shows them. The cards, the project list in the
// hero and the counts all come from this list.
//
//   name      the customer's name as they write it
//   logo      optional: a file in public/img/customers/, e.g. '/img/customers/acme.svg' (initials show without one)
//   industry  e.g. 'Manufacturing'
//   place     city or state, and country, e.g. 'Vadodara, India'
//   country   used for the count of countries, e.g. 'India'
//   year      the year the project went live
//   services  what we provided, as service ids: 'custom-software', 'hardware', 'apps', 'ai-data'
//   built     one sentence: what we built for them
//   details   two to four short lines: the parts of it
//   quote     optional: { text, who, role } in the customer's own words, with their permission
//   sample    true on a placeholder (they look like real entries on the page, so they must not stay). While every
//             entry is a sample, the page is left out of the nav and footer (but for a DEMO=1 build) and asks search
//             engines not to index it.
//             Delete the samples once real customers are in.
export const CUSTOMERS = [
  {
    name: 'Packaging plant',
    industry: 'Manufacturing',
    place: 'Gujarat, India',
    country: 'India',
    year: 2025,
    services: ['custom-software', 'hardware'],
    built: 'An ERP for orders, stock and production, with tablet apps on the forklifts in its warehouse.',
    details: ['Inventory, production and dispatch modules', 'Forklift tablets that pick from live orders', 'Stores team trained on site'],
    sample: true,
  },
  {
    name: 'Freight carrier',
    industry: 'Logistics',
    place: 'Texas, United States',
    country: 'United States',
    year: 2025,
    services: ['apps', 'ai-data'],
    built: 'A driver app for the day’s trips, and a model that flags the trips likely to run late.',
    details: ['Android app for drivers', 'Late-trip model trained on past trips', 'Dashboard for the dispatch desk'],
    sample: true,
  },
  {
    name: 'Clinic group',
    industry: 'Healthcare',
    place: 'Maharashtra, India',
    country: 'India',
    year: 2024,
    services: ['apps'],
    built: 'A booking app for patients and the admin panel the front desk runs it from.',
    details: ['Android and iOS booking app', 'Admin panel for the front desk', 'Reminders by SMS and email'],
    sample: true,
  },
  {
    name: 'Electrical distributor',
    industry: 'Retail',
    place: 'Tamil Nadu, India',
    country: 'India',
    year: 2024,
    services: ['custom-software'],
    built: 'A CRM for the sales team, linked to the accounting software the office already used.',
    details: ['Leads, quotes and follow-ups', 'Link to the accounting package', 'Weekly sales report for the owners'],
    sample: true,
  },
]

// the page goes public (nav, footer, search engines) once one entry is a real customer
export const CUSTOMERS_LIVE = CUSTOMERS.some(c => !c.sample)
// a demo build (DEMO=1, set on the Render demo in render.yaml) links the page while it still holds samples; it
// stays out of search engines until CUSTOMERS_LIVE
const DEMO = globalThis.process?.env?.DEMO === '1'
export const CUSTOMERS_LINKED = CUSTOMERS_LIVE || DEMO
