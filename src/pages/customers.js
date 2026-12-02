// Our customers: one entry per project, in the order the page shows them. The rows, the turntable in the hero
// (hairline/orbit.js) and the counts all come from this list.
//
//   name      the project, as we call it
//   customer  optional: who it was for, as they write their name (left out while we can't name them)
//   logo      optional: their logo, a file in public/img/customers/, e.g. '/img/customers/everest-forging.svg'.
//             With one, the card shows it in place of the icon and it joins the logo row above the cards
//   category  the kind of work, e.g. 'ERP'
//   industry  e.g. 'Healthcare'
//   place     optional: city and country, or country, e.g. 'Nairobi, Kenya'
//   year      optional: the year it went live
//   services  what we provided, as service ids: 'custom-software', 'hardware', 'apps', 'ai-data'
//   built     one or two sentences: what we built
//   details   up to four short lines: the parts of it (none when the sentence says it all)
//   icon      the card's line icon, a name from src/components/ProjectIcons.jsx
//   shape     its block on the hero's turntable (hairline/orbit.js): shop, phone, tower, dashboard, clinic, book,
//             solar, factory, crate, tyre, tiffin, server, capsule or chip
//   quote     optional: { text, who, role } in the customer's own words, with their permission
//   sample    true on a made-up placeholder: while every entry is one, the page stays out of the nav and footer (but
//             for a DEMO=1 build) and asks search engines not to index it
//
// Our projects, in the words we were given them: industry first, then software for businesses, then health,
// automation and AI. Most customers aren't named yet: add customer and logo as each
// one agrees to be shown.
export const CUSTOMERS = [
  {
    name: 'Solar Kwik',
    category: 'SaaS platform',
    industry: 'Solar energy',
    services: ['custom-software'],
    built: 'Solar Kwik, a SaaS platform for the solar industry.',
    details: [],
    icon: 'sun',
    shape: 'solar',
  },
  {
    name: 'Manufacturing ERP',
    customer: 'Everest Forging',
    category: 'Enterprise software',
    industry: 'Forging',
    services: ['custom-software'],
    built: 'The ERP that runs Everest Forging\'s manufacturing, and the systems around it.',
    details: [],
    icon: 'building-gear',
    shape: 'factory',
  },
  {
    name: 'Tyre warehouse management',
    customer: 'Yokohama',
    category: 'Warehouse software',
    industry: 'Tyres',
    place: 'Dahej, India',
    services: ['custom-software'],
    built: 'Tyre management software for the warehouse at Yokohama\'s plant in Dahej.',
    details: [],
    icon: 'vinyl',
    shape: 'tyre',
  },
  {
    name: 'Inventory, accounts and e-trading',
    category: 'Business software',
    industry: 'Tobacco',
    place: 'United States',
    services: ['custom-software'],
    built: 'Inventory management, account management and e-trading software, running at a tobacco company in the US.',
    details: ['Inventory management', 'Account management', 'E-trading'],
    icon: 'box-seam',
    shape: 'crate',
  },
  {
    name: 'Pharma software',
    category: 'Business software',
    industry: 'Pharmaceuticals',
    services: ['custom-software'],
    built: 'Software for pharma companies, covering procurement, QA and QC, and more.',
    details: ['Procurement', 'QA and QC'],
    icon: 'capsule',
    shape: 'capsule',
  },
  {
    name: 'Accounting software',
    category: 'Business software',
    industry: 'Finance and accounting',
    place: 'Nairobi, Kenya',
    services: ['custom-software'],
    built: 'Accounting software, in use today in Nairobi, Kenya.',
    details: [],
    icon: 'calculator',
    shape: 'book',
  },
  {
    name: 'Travel quotation platform',
    category: 'Platform',
    industry: 'Travel',
    place: 'Dubai, UAE',
    services: ['custom-software'],
    built: 'A travel platform for Dubai: build quotations for travellers and upload hotel rates.',
    details: ['Quotations', 'Hotel rate uploads'],
    icon: 'airplane',
    shape: 'tower',
  },
  {
    name: 'Tiffin service management',
    category: 'Operations software',
    industry: 'Food services',
    place: 'Canada',
    services: ['custom-software'],
    built: 'Software that tiffin service providers in Canada use to run their whole operation.',
    details: [],
    icon: 'cup-hot',
    shape: 'tiffin',
  },
  {
    name: 'Insurance agent software',
    category: 'Policy management',
    industry: 'Insurance',
    services: ['custom-software'],
    built: 'Software where insurance agents add and manage their policies and see which ones are due for renewal.',
    details: ['Policy management', 'Renewals'],
    icon: 'shield-check',
    shape: 'phone',
  },
  {
    name: 'Vyavahar',
    category: 'Retail app',
    industry: 'Retail and grocery',
    services: ['apps'],
    built: 'An app for retailers such as a small grocery store: record every entry of stock in and out, and create sale and purchase bills.',
    details: ['Stock inward and outward', 'Sale bills', 'Purchase bills'],
    icon: 'shop',
    shape: 'shop',
  },
  {
    name: 'Heart health simulation',
    category: 'Health app',
    industry: 'Healthcare',
    services: ['apps'],
    built: 'A simulation for people with heart and cholesterol conditions: they enter their medication, the steps they walked and their blood pressure, and see it all as graphs.',
    details: ['Medication', 'Steps walked', 'Blood pressure readings', 'Graphs'],
    icon: 'heart-pulse',
    shape: 'dashboard',
  },
  {
    name: 'OPD and prescriptions for doctors',
    category: 'Clinic software',
    industry: 'Healthcare',
    services: ['custom-software'],
    built: 'Software for doctors with everything the OPD needs: write several prescriptions for one patient, print them, and send the patient a WhatsApp notification.',
    details: ['OPD', 'Several prescriptions per patient', 'Printing', 'WhatsApp notifications'],
    icon: 'prescription2',
    shape: 'clinic',
  },
  {
    name: 'Automation workflows',
    category: 'Automation',
    industry: 'Many industries',
    services: ['custom-software', 'ai-data'],
    built: '80 automation workflows for businesses across industries, running 24/7 on servers.',
    details: [],
    icon: 'hdd-rack',
    shape: 'server',
  },
  {
    name: 'Machine learning models',
    category: 'AI models',
    industry: 'Many industries',
    services: ['ai-data'],
    built: 'Prediction models, deep learning models and pre-trained models we built and trained.',
    details: ['Prediction models', 'Deep learning models', 'Pre-trained models'],
    icon: 'cpu',
    shape: 'chip',
  },
]

// the page goes public (nav, footer, search engines) once one entry is not a sample
export const CUSTOMERS_LIVE = CUSTOMERS.some(c => !c.sample)
// a demo build (DEMO=1, set on the Render demo in render.yaml) links the page while it still holds samples; it
// stays out of search engines until CUSTOMERS_LIVE
const DEMO = globalThis.process?.env?.DEMO === '1'
export const CUSTOMERS_LINKED = CUSTOMERS_LIVE || DEMO
