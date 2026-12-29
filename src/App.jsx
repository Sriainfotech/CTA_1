import { Suspense, lazy, useEffect, useState } from 'react'
import { Route, Routes, useLocation } from 'react-router-dom'
import { motion, useScroll, useSpring } from 'motion/react'
import Header from './components/Header.jsx'
import Footer from './components/Footer.jsx'
import SubscribeModal from './components/SubscribeModal.jsx'
import { ease } from './components/ui.jsx'
import Home from './pages/Home.jsx'
import { events as events_ } from './data/events.js'
import ErrorBoundary from './components/ErrorBoundary.jsx'

/* Inner pages load on demand */
const page = (load, name = 'default') => lazy(() => load().then((m) => ({ default: m[name] })))
const about = () => import('./pages/About.jsx')
const leadership = () => import('./pages/Leadership.jsx')
const membership = () => import('./pages/Membership.jsx')
const events = () => import('./pages/Events.jsx')
const misc = () => import('./pages/Misc.jsx')
const Vision = page(about, 'Vision'), Goals = page(about, 'Goals')
const Executive = page(leadership, 'Executive'), Advisory = page(leadership, 'Advisory')
const Trustees = page(leadership, 'Trustees'), PastPresidents = page(leadership, 'PastPresidents')
const Benefits = page(membership, 'Benefits'), Join = page(membership, 'Join')
const Sponsors = page(() => import('./pages/Sponsors.jsx'))
const Gallery = page(() => import('./pages/Gallery.jsx'))
const Events = page(events, 'Events'), EventDetail = page(events, 'EventDetail')
const Contact = page(misc, 'Contact'), Donate = page(misc, 'Donate'), Login = page(misc, 'Login'), NotFound = page(misc, 'NotFound')

// path, component, title, description
const routes = [
  ['/', Home, 'Home', 'Columbus Telangana Association is a non-profit, Ohio-based organization founded in 2009 to preserve and celebrate Telangana culture.'],
  ['/vision-mission', Vision, 'Vision & Mission', 'The vision and mission of Columbus Telangana Association.'],
  ['/goals', Goals, 'Our Goals', 'Preserving culture, building community, supporting charity, youth programs and health camps.'],
  ['/executive-committee', Executive, 'Executive Committee', 'The executive committee and volunteer teams of Columbus Telangana Association.'],
  ['/advisory-board', Advisory, 'Advisory Board', 'The advisory board of Columbus Telangana Association.'],
  ['/board-of-trustees', Trustees, 'Board of Trustees', 'The board of trustees of Columbus Telangana Association.'],
  ['/past-presidents', PastPresidents, 'Past Presidents', 'Past presidents of Columbus Telangana Association since 2009.'],
  ['/member-benefits', Benefits, 'Member Benefits', 'Member discounts on events, dental care, tuition, restaurants and groceries.'],
  ['/become-a-member', Join, 'Become a Member', 'Join Columbus Telangana Association and enjoy member benefits.'],
  ['/sponsors', Sponsors, 'Sponsors', 'The sponsors who support Columbus Telangana Association.'],
  ['/events', Events, 'Events', 'Festivals, sports and community programs from Columbus Telangana Association.'],
  ['/events/:slug', EventDetail, 'Event', 'A Columbus Telangana Association event.'],
  ['/donate', Donate, 'Donate', 'Support Columbus Telangana Association, a non-profit serving the Telangana community in Ohio.'],
  ['/gallery', Gallery, 'Gallery', 'Photos from Columbus Telangana Association events.'],
  ['/contact', Contact, 'Contact', 'Contact Columbus Telangana Association in Powell, Ohio.'],
  ['/login', Login, 'Member Login', 'Member login for Columbus Telangana Association.'],
  ['*', NotFound, 'Page not found', 'This page could not be found.'],
]

function setMeta(key, value, attr = 'name') {
  let tag = document.head.querySelector(`meta[${attr}="${key}"]`)
  if (!tag) {
    tag = document.head.appendChild(document.createElement('meta'))
    tag.setAttribute(attr, key)
  }
  tag.content = value
}

const colors = ['bg-rani', 'bg-tangedu', 'bg-jammi', 'bg-blue', 'bg-plum']

export default function App() {
  const { pathname } = useLocation()
  const [subscribe, setSubscribe] = useState(false)
  const [first] = useState(pathname)
  const [navigated, setNavigated] = useState(false)
  const { scrollYProgress } = useScroll()
  const progress = useSpring(scrollYProgress, { stiffness: 120, damping: 30 })

  useEffect(() => {
    window.scrollTo(0, 0)
    if (pathname !== first) setNavigated(true)
    const event = events_.find((e) => pathname === `/events/${e.slug}`)
    const match = routes.find(([p]) => p === pathname) || routes.at(-1)
    const name = event?.title || match[2]
    const description = event ? `${event.title}, ${event.dateLong}, ${event.location}.` : match[3]
    const title = pathname === '/' ? 'Columbus Telangana Association (కొలంబస్ తెలంగాణ అసోసియేషన్)' : `${name} | Columbus Telangana Association`
    document.title = title
    setMeta('description', description)
    setMeta('og:title', title, 'property')
    setMeta('og:description', description, 'property')
    setMeta('robots', (event || routes.some(([p]) => p === pathname)) && pathname !== '/login' ? 'index,follow' : 'noindex')
  }, [pathname, first])

  const open = () => setSubscribe(true)
  return (
    <div className="overflow-x-clip">
      <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-full focus:bg-tangedu focus:px-5 focus:py-2">Skip to content</a>
      <motion.div className="tiers fixed inset-x-0 top-0 z-[60] !h-1 origin-left" style={{ scaleX: progress }} />
      <Header onSubscribe={open} />

      {/* Page change: five flower tiers lift away */}
      {(navigated || pathname !== first) && (
        <div key={pathname} className="pointer-events-none fixed inset-0 z-40 flex" aria-hidden="true">
          {colors.map((c, i) => (
            <motion.span key={c} className={`h-full flex-1 ${c}`} initial={{ y: 0 }} animate={{ y: '-101%' }} transition={{ duration: 0.7, delay: i * 0.06, ease }} />
          ))}
        </div>
      )}

      <main id="main">
        <ErrorBoundary key={pathname}>
          <Suspense fallback={<div role="status" className="min-h-dvh bg-night"><span className="sr-only">Loading</span></div>}>
            <Routes>
              {routes.map(([path, Page]) => <Route key={path} path={path} element={<Page key={pathname} />} />)}
            </Routes>
          </Suspense>
        </ErrorBoundary>
      </main>
      <Footer onSubscribe={open} />
      {subscribe && <SubscribeModal onClose={() => setSubscribe(false)} />}
    </div>
  )
}
