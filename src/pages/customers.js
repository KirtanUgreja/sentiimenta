// Our customers: one entry per project, in the order the page shows them. The rows, the turntable in the hero
// (hairline/orbit.js) and the counts all come from this list.
//
//   name      the project, or the customer's name as they write it once you can name them
//   customer  optional: who it was for, e.g. 'Acme Foods' (left out, the row shows the project alone)
//   logo      optional: a file in public/img/customers/, e.g. '/img/customers/acme.svg' (initials show without one)
//   category  the kind of work, e.g. 'Web development'
//   industry  e.g. 'Healthcare'
//   place     optional: city or state, and country, e.g. 'Vadodara, India'
//   year      optional: the year it went live
//   services  what we provided, as service ids: 'custom-software', 'hardware', 'apps', 'ai-data'
//   built     one sentence: what we built
//   details   up to four short lines: the parts of it (none when the sentence says it all)
//   shape     its block on the hero's turntable: 'shop', 'phone', 'tower', 'dashboard', 'clinic' or 'book'
//   quote     optional: { text, who, role } in the customer's own words, with their permission
//   sample    true on a made-up placeholder: while every entry is one, the page stays out of the nav and footer (but
//             for a DEMO=1 build) and asks search engines not to index it
//
// The six below are the projects the old site's Portfolio page lists (sentiimenta-ai.com/portfolio), in its
// words. It names no customers, places or years, so neither do these: add them as you confirm them.
export const CUSTOMERS = [
  {
    name: 'E-commerce platform',
    category: 'Web development',
    industry: 'Retail',
    services: ['apps', 'custom-software'],
    built: 'A full-featured e-commerce platform with inventory management and payment integration.',
    details: ['Online shop', 'Inventory management', 'Payment integration'],
    shape: 'shop',
  },
  {
    name: 'Fitness tracking app',
    category: 'Mobile development',
    industry: 'Health and fitness',
    services: ['apps'],
    built: 'A cross-platform mobile app for tracking workouts and nutrition.',
    details: ['Cross-platform mobile app', 'Workout tracking', 'Nutrition tracking'],
    shape: 'phone',
  },
  {
    name: 'Real estate portal',
    category: 'Web application',
    industry: 'Real estate',
    services: ['apps'],
    built: 'A real estate platform with property listings and agent management.',
    details: ['Property listings', 'Agent management'],
    shape: 'tower',
  },
  {
    name: 'Business analytics dashboard',
    category: 'Enterprise solution',
    industry: 'Business intelligence',
    services: ['custom-software', 'ai-data'],
    built: 'A custom analytics dashboard for real-time business intelligence.',
    details: ['Custom dashboard', 'Real-time business intelligence'],
    shape: 'dashboard',
  },
  {
    name: 'Healthcare management system',
    category: 'Software development',
    industry: 'Healthcare',
    services: ['custom-software'],
    built: 'A healthcare management system for clinics.',
    details: [],
    shape: 'clinic',
  },
  {
    name: 'Educational platform',
    category: 'Web development',
    industry: 'Education',
    services: ['apps'],
    built: 'An online learning platform with course management and video streaming.',
    details: ['Online learning platform', 'Course management', 'Video streaming'],
    shape: 'book',
  },
]

// the page goes public (nav, footer, search engines) once one entry is not a sample
export const CUSTOMERS_LIVE = CUSTOMERS.some(c => !c.sample)
// a demo build (DEMO=1, set on the Render demo in render.yaml) links the page while it still holds samples; it
// stays out of search engines until CUSTOMERS_LIVE
const DEMO = globalThis.process?.env?.DEMO === '1'
export const CUSTOMERS_LINKED = CUSTOMERS_LIVE || DEMO
