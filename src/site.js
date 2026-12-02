// The site's pages: one HTML file each (scripts/make-html.mjs writes them from page.template.html),
// prerendered at build (scripts/prerender.mjs). `moments` lists the scroll moments a page mounts; `noindex` keeps a
// page out of search engines.
import { CUSTOMERS_LIVE } from './pages/customers.js'

export const PAGES = [
  {
    id: 'home', path: '/', file: 'index.html',
    title: 'Sentiment AI: custom software, apps and AI, built end to end',
    description: 'ERP and CRM systems, factory software, apps for phones, tablets and machines, and machine learning, built end to end by Sentiment AI in Vadodara.',
    moments: ['letters-assemble'],
  },
  {
    id: 'custom-software', path: '/custom-software/', file: 'custom-software/index.html',
    title: 'ERP, CRM and factory software | Sentiment AI',
    description: 'Custom ERP, CRM and factory management software for offices and plants: orders, stock, production, accounts and people in one system.',
    moments: ['word-highlight'],
  },
  {
    id: 'hardware', path: '/hardware/', file: 'hardware/index.html',
    title: 'Apps for forklifts, scanners and machines | Sentiment AI',
    description: 'Apps for the hardware in your plant or warehouse: forklift tablets, handheld scanners, machine touch screens and kiosks, linked to your ERP.',
    moments: ['cursor-spotlight'],
  },
  {
    id: 'apps', path: '/apps/', file: 'apps/index.html',
    title: 'Mobile and web app development | Sentiment AI',
    description: 'Android, iOS and web apps for customers and staff: portals, field apps, admin panels and the APIs behind them.',
    moments: ['letters-assemble'],
  },
  {
    id: 'ai-data', path: '/ai-data/', file: 'ai-data/index.html',
    title: 'AI, machine learning and data science | Sentiment AI',
    description: 'Machine learning models, data analysis and LLM tools built in Python, with seven past projects open to read on GitHub.',
    moments: ['pinned-chapters'],
  },
  {
    id: 'customers', path: '/customers/', file: 'customers/index.html',
    title: 'Our customers | Sentiment AI',
    description: 'The companies Sentiment AI has built software, apps for hardware, mobile apps and AI for, and what each one got.',
    moments: ['counter-rolls'],
    noindex: !CUSTOMERS_LIVE,
  },
  {
    id: 'about', path: '/about/', file: 'about/index.html',
    title: 'About Sentiment AI',
    description: 'Sentiment AI is a software, apps and AI company in Vadodara, India, building end to end for companies in India and abroad.',
    moments: ['letters-assemble'],
  },
  {
    id: 'contact', path: '/contact/', file: 'contact/index.html',
    title: 'Start a project | Sentiment AI',
    description: 'Send Sentiment AI a project brief for custom software, an app for your hardware, a mobile or web app or an AI project. We reply by email.',
    moments: ['liquid-type'],
  },
]

// the four services, in the order the nav, the home cards and the footer list them
export const SERVICES = [
  { id: 'custom-software', path: '/custom-software/', name: 'Custom software', short: 'Software' },
  { id: 'hardware', path: '/hardware/', name: 'Apps for hardware', short: 'Hardware' },
  { id: 'apps', path: '/apps/', name: 'Mobile and web apps', short: 'Apps' },
  { id: 'ai-data', path: '/ai-data/', name: 'AI and data', short: 'AI & Data' },
]
