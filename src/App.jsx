import { useEffect, useState } from 'react'
import { Route, Routes, useLocation } from 'react-router-dom'
import { motion, useScroll, useSpring } from 'motion/react'
import Header from './components/Header.jsx'
import Footer from './components/Footer.jsx'
import SubscribeModal from './components/SubscribeModal.jsx'
import { ease } from './components/ui.jsx'
import Home from './pages/Home.jsx'
import { Vision, Goals } from './pages/About.jsx'
import { Executive, Advisory, Trustees, PastPresidents } from './pages/Leadership.jsx'
import { Benefits, Join } from './pages/Membership.jsx'
import Sponsors from './pages/Sponsors.jsx'
import { Events, EventDetail } from './pages/Events.jsx'
import Gallery from './pages/Gallery.jsx'
import { Contact, Donate, Login, NotFound } from './pages/Misc.jsx'

const routes = [
  ['/', Home, 'Home'], ['/vision-mission', Vision, 'Vision & Mission'], ['/goals', Goals, 'Our Goals'],
  ['/executive-committee', Executive, 'Executive Committee'], ['/advisory-board', Advisory, 'Advisory Board'],
  ['/board-of-trustees', Trustees, 'Board of Trustees'], ['/past-presidents', PastPresidents, 'Past Presidents'],
  ['/member-benefits', Benefits, 'Member Benefits'], ['/become-a-member', Join, 'Become a Member'],
  ['/sponsors', Sponsors, 'Sponsors'], ['/events', Events, 'Events'], ['/events/:slug', EventDetail, 'Event'],
  ['/donate', Donate, 'Donate'], ['/gallery', Gallery, 'Gallery'], ['/contact', Contact, 'Contact'],
  ['/login', Login, 'Member Login'], ['*', NotFound, 'Page not found'],
]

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
    const match = routes.find(([p]) => p === pathname) || (pathname.startsWith('/events/') ? routes[11] : routes.at(-1))
    document.title = pathname === '/' ? 'Columbus Telangana Association (కొలంబస్ తెలంగాణ అసోసియేషన్)' : `${match[2]} | Columbus Telangana Association`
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
        <Routes>
          {routes.map(([path, Page]) => <Route key={path} path={path} element={<Page key={pathname} />} />)}
        </Routes>
      </main>
      <Footer onSubscribe={open} />
      {subscribe && <SubscribeModal onClose={() => setSubscribe(false)} />}
    </div>
  )
}
