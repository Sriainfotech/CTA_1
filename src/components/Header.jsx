import { useEffect, useState } from 'react'
import { Link, NavLink, useLocation } from 'react-router-dom'
import { AnimatePresence, motion } from 'motion/react'
import { ChevronDown, Menu, X } from 'lucide-react'
import { nav, social, telugu } from '../data/site.js'
import { Button, ease } from './ui.jsx'

export default function Header({ onSubscribe }) {
  const { pathname } = useLocation()
  const [open, setOpen] = useState(null) // desktop dropdown label
  const [mobile, setMobile] = useState(false)
  const [scrolled, setScrolled] = useState(false)

  // Tapping or clicking anywhere else closes the dropdown
  useEffect(() => {
    if (!open) return
    const outside = (e) => !e.target.closest('[data-dropdown]') && setOpen(null)
    document.addEventListener('pointerdown', outside)
    return () => document.removeEventListener('pointerdown', outside)
  }, [open])

  useEffect(() => { setOpen(null); setMobile(false) }, [pathname])
  useEffect(() => {
    const f = () => setScrolled(window.scrollY > 24)
    f()
    window.addEventListener('scroll', f, { passive: true })
    return () => window.removeEventListener('scroll', f)
  }, [])
  useEffect(() => {
    document.body.style.overflow = mobile ? 'hidden' : ''
    const esc = (e) => e.key === 'Escape' && (setMobile(false), setOpen(null))
    const wide = () => window.matchMedia('(min-width: 64rem)').matches && setMobile(false)
    window.addEventListener('keydown', esc)
    window.addEventListener('resize', wide)
    return () => { window.removeEventListener('keydown', esc); window.removeEventListener('resize', wide); document.body.style.overflow = '' }
  }, [mobile])

  const active = (item) => (item.to ? pathname === item.to || (item.to !== '/' && pathname.startsWith(item.to)) : item.children.some((c) => c.to === pathname))

  return (
    <header className="fixed inset-x-0 top-0 z-50">
      <motion.div className="hidden overflow-hidden bg-night text-xs text-white/70 md:block short:!hidden" animate={{ height: scrolled ? 0 : 34 }} inert={scrolled}>
        <div className="wrap flex h-[34px] items-center justify-end gap-4 whitespace-nowrap lg:justify-between">
          <p className="hidden min-w-0 truncate lg:block">Welcome to Columbus Telangana Association <span className="font-telugu text-white">({telugu})</span></p>
          <div className="flex shrink-0 items-center gap-5">
            {Object.entries(social).map(([n, url]) => <a key={n} href={url} target="_blank" rel="noreferrer" className="hover:text-tangedu">{n}</a>)}
            <button onClick={onSubscribe} className="hover:text-tangedu">Subscribe</button>
            <Link to="/login" className="font-semibold text-tangedu hover:text-white">Member login</Link>
          </div>
        </div>
      </motion.div>

      <div className={`border-b border-plum/10 bg-white transition-shadow ${scrolled ? 'shadow-xl shadow-night/15' : ''}`}>
        <div className="mx-auto flex h-16 w-[calc(100%-1.5rem)] max-w-[86rem] items-center justify-between gap-2 md:h-[68px] xl:w-[calc(100%-2.5rem)] short:h-14">
          <Link to="/" aria-label="Columbus Telangana Association, home" className="min-w-0">
            <img src="/img/Round-CTA-Logo5.png" alt="Columbus Telangana Association" className="h-14 w-auto max-w-full object-contain object-left md:h-[64px] lg:h-12 xl:h-14 min-[90rem]:h-[64px] short:h-12" />
          </Link>

          <nav aria-label="Main" className="hidden shrink-0 items-center lg:flex">
            {nav.map((item) => {
              const link = `relative flex items-center gap-0.5 whitespace-nowrap px-1.5 py-5 text-[13px] font-semibold xl:gap-1 xl:px-2.5 xl:text-sm short:py-4 ${active(item) ? 'text-rani' : 'text-plum hover:text-rani'}`
              const line = active(item) && <motion.span layoutId="underline" className="tiers absolute inset-x-1.5 bottom-0 !h-1 xl:inset-x-2.5" />
              if (item.to) return <NavLink key={item.label} to={item.to} end={item.to === '/'} onFocus={() => setOpen(null)} className={link}>{item.label}{line}</NavLink>
              const isOpen = open === item.label
              return (
                <div key={item.label} data-dropdown className="relative"
                  onPointerEnter={(e) => e.pointerType === 'mouse' && setOpen(item.label)}
                  onPointerLeave={(e) => e.pointerType === 'mouse' && setOpen(null)}
                  onBlur={(e) => !e.currentTarget.contains(e.relatedTarget) && setOpen(null)}>
                  {/* A mouse click keeps the hovered menu open; touch and keyboard toggle it */}
                  <button aria-expanded={isOpen} className={link} onClick={(e) => setOpen(e.nativeEvent.pointerType === 'mouse' || !isOpen ? item.label : null)}>
                    {item.label}
                    <ChevronDown size={13} className={`transition-transform ${isOpen ? 'rotate-180' : ''}`} />
                    {line}
                  </button>
                  <AnimatePresence>
                    {isOpen && (
                      <motion.div className="absolute left-1/2 top-full -translate-x-1/2 pt-px" initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: 6 }} transition={{ duration: 0.25, ease }}>
                        <div className="max-h-[calc(100dvh-7.5rem)] w-64 overflow-y-auto rounded-b-2xl rounded-t-md bg-white shadow-2xl shadow-night/30 ring-1 ring-plum/10">
                          <div className="tiers !h-1" />
                          <ul className="p-2">
                            {item.children.map((c) => (
                              <li key={c.to}>
                                <Link to={c.to} onClick={() => setOpen(null)} aria-current={pathname === c.to ? 'page' : undefined} className="group block rounded-xl px-3.5 py-2.5 hover:bg-mist aria-[current=page]:bg-lilac short:py-1.5">
                                  <span className="block font-display font-bold text-plum group-hover:text-rani">{c.label}</span>
                                  <span className="block text-xs text-soft short:hidden">{c.hint}</span>
                                </Link>
                              </li>
                            ))}
                          </ul>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              )
            })}
          </nav>

          <div className="flex shrink-0 items-center gap-2 sm:gap-3">
            <img src="/img/logo-right.png" alt="" className="hidden h-14 w-auto min-[96rem]:block" />
            <span className="hidden min-[26rem]:block"><Button to="/donate" tone="yellow" icon={null} className="!px-4 !py-2.5 xl:!px-6">Donate</Button></span>
            <button onClick={() => setMobile(true)} aria-label="Open menu" aria-expanded={mobile} className="grid size-11 place-items-center rounded-full bg-plum text-white lg:hidden">
              <Menu size={20} />
            </button>
          </div>
        </div>
      </div>

      {/* Full-screen mobile menu */}
      <AnimatePresence>
        {mobile && (
          <motion.div role="dialog" aria-modal="true" aria-label="Menu" className="fixed inset-0 flex h-dvh flex-col overflow-y-auto overscroll-contain bg-night text-white lg:hidden"
            initial={{ clipPath: 'circle(0% at 92% 5%)' }} animate={{ clipPath: 'circle(160% at 92% 5%)' }} exit={{ clipPath: 'circle(0% at 92% 5%)' }} transition={{ duration: 0.7, ease }}>
            <div className="sticky top-0 z-10 shrink-0 bg-night">
              <div className="wrap flex items-center justify-between py-3 short:py-2">
                <img src="/img/cta.png" alt="CTA" className="size-14 rounded-full bg-white short:size-10" />
                <button autoFocus onClick={() => setMobile(false)} aria-label="Close menu" className="grid size-11 place-items-center rounded-full bg-white text-plum short:size-10"><X size={20} /></button>
              </div>
              <div className="tiers !h-1" />
            </div>
            <nav aria-label="Mobile" className="wrap flex-1 pb-8">
              <div className="sm:columns-2 sm:gap-10">
                {nav.map((item, i) => (
                  <motion.div key={item.label} className="break-inside-avoid border-b border-white/10 py-3 short:py-2" initial={{ opacity: 0, x: -30 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.15 + i * 0.04 }}>
                    {item.to ? (
                      <Link to={item.to} onClick={() => setMobile(false)} className={`block font-display text-2xl font-bold short:text-xl ${active(item) ? 'text-tangedu' : ''}`}>{item.label}</Link>
                    ) : (
                      <>
                        <p className="font-display text-sm font-bold text-tangedu">{item.label}</p>
                        <ul className="mt-2 grid grid-cols-2 gap-2">
                          {item.children.map((c) => (
                            <li key={c.to}><Link to={c.to} onClick={() => setMobile(false)} className={`flex h-full min-h-11 items-center rounded-xl px-3 py-2 text-sm leading-tight short:min-h-9 ${pathname === c.to ? 'bg-rani' : 'bg-white/10'}`}>{c.label}</Link></li>
                          ))}
                        </ul>
                      </>
                    )}
                  </motion.div>
                ))}
              </div>
              <div className="mt-6 flex flex-wrap gap-3">
                <Button to="/donate" tone="yellow" onClick={() => setMobile(false)}>Donate now</Button>
                <Button to="/login" tone="light" onClick={() => setMobile(false)}>Member login</Button>
                <Button tone="light" onClick={() => { setMobile(false); onSubscribe() }}>Subscribe</Button>
              </div>
              <div className="mt-6 flex gap-5 text-sm text-white/70">
                {Object.entries(social).map(([n, url]) => <a key={n} href={url} target="_blank" rel="noreferrer">{n}</a>)}
              </div>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  )
}
