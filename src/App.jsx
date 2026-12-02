import Nav from './components/Nav.jsx'
import Closing from './components/Closing.jsx'
import Home from './pages/Home.jsx'
import ServicePage from './pages/ServicePage.jsx'
import AiData from './pages/AiData.jsx'
import About from './pages/About.jsx'
import Contact from './pages/Contact.jsx'
import Customers from './pages/Customers.jsx'
import { SOFTWARE, HARDWARE, APPS } from './pages/services.js'

const PAGES = {
  home: () => <Home />,
  'custom-software': () => <ServicePage s={SOFTWARE} />,
  hardware: () => <ServicePage s={HARDWARE} />,
  apps: () => <ServicePage s={APPS} />,
  'ai-data': () => <AiData />,
  customers: () => <Customers />,
  about: () => <About />,
  contact: () => <Contact />,
}

// one page of the site: the nav, the page's sections in main, the footer (no close row on the contact page)
export default function App({ page = 'home' }) {
  const Page = PAGES[page] || PAGES.home
  return (
    <>
      <Nav page={page} />
      <main id="top"><Page /></main>
      <Closing call={page === 'contact' ? 'linkedin' : 'main'} />
    </>
  )
}
