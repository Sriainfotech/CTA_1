import { useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { AnimatePresence, motion, useScroll, useTransform } from 'motion/react'
import { Play } from 'lucide-react'
import { gallery, goals, intro, presidents, telugu } from '../data/site.js'
import { events } from '../data/events.js'
import { pastPresidents, trustees, executive } from '../data/team.js'
import { sponsorTiers } from '../data/sponsors.js'
import Petals from '../components/Petals.jsx'
import EventTicket from '../components/EventTicket.jsx'
import { Bud, Button, Counter, Heading, Marquee, Reveal, SplitText, ease } from '../components/ui.jsx'

const slides = ['/img/Bathukamma_image.jpg', '/img/1.jpg', '/img/background.jpg']
const captions = ['Saddula Bathukamma', 'Coming together', 'Playing together']

function Hero() {
  const [i, setI] = useState(0)
  const ref = useRef(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] })
  const y = useTransform(scrollYProgress, [0, 1], ['0%', '22%'])
  useEffect(() => {
    const t = setInterval(() => setI((v) => (v + 1) % slides.length), 6000)
    return () => clearInterval(t)
  }, [i])

  return (
    <section ref={ref} className="relative isolate flex min-h-svh flex-col justify-end overflow-hidden bg-night pt-20 text-white md:pt-[118px] short:pt-16">
      <motion.div style={{ y }} className="absolute inset-0 -z-10">
        <AnimatePresence initial={false}>
          <motion.img key={slides[i]} src={slides[i]} alt="" className="absolute inset-0 size-full object-cover"
            initial={{ clipPath: 'circle(0% at 75% 45%)', scale: 1.25 }} animate={{ clipPath: 'circle(150% at 75% 45%)', scale: 1.05 }}
            exit={{ opacity: 0.99 }} transition={{ duration: 1.6, ease: [0.65, 0, 0.35, 1] }} />
        </AnimatePresence>
      </motion.div>
      <div className="absolute inset-0 -z-10 bg-gradient-to-t from-night via-night/45 to-transparent" />
      <div className="absolute inset-0 -z-10 bg-gradient-to-r from-night/80 to-transparent" />
      <Petals />

      <div className="wrap relative pb-12 sm:pb-16 short:pb-9">
        <motion.p initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 }} className="font-telugu text-[clamp(1rem,min(4.8vw,3.8svh),1.875rem)] text-tangedu">{telugu}</motion.p>
        <h1 className="mt-2 text-[clamp(2rem,min(13.5vw,13svh),7.75rem)] font-extrabold leading-[0.94] tracking-tight short:text-[clamp(1.75rem,11svh,3.5rem)]">
          <SplitText text="Columbus" delay={0.35} /><br />
          <SplitText text="Telangana" className="text-tangedu" delay={0.45} /><br />
          <SplitText text="Association" delay={0.55} />
        </h1>
        <div className="mt-5 flex flex-col justify-between gap-5 md:flex-row md:items-end md:gap-8 tall:mt-8 short:mt-3">
          <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.9, ease }}>
            <p className="max-w-xl text-sm text-white/80 sm:text-lg short:text-sm">A non-profit, Ohio-based organization preserving and celebrating Telangana culture since 2009.</p>
            <div className="mt-4 flex flex-wrap gap-2 sm:gap-3 tall:mt-6 short:mt-3">
              <Button to="/become-a-member" tone="yellow" className="max-sm:!px-4 max-sm:!py-3 short:!py-2.5">Become a Member</Button>
              <Button to="/events" tone="light" className="max-sm:!px-4 max-sm:!py-2.5 short:!py-2">Upcoming Events</Button>
            </div>
          </motion.div>
          <div className="w-full max-w-sm md:w-80 md:shrink-0 short:max-md:hidden">
            <p className="text-sm text-white/70 short:hidden">{captions[i]}</p>
            <div className="flex gap-2">
              {slides.map((s, n) => (
                <button key={s} onClick={() => setI(n)} aria-label={`Show slide ${n + 1}`} aria-current={n === i} className="h-6 flex-1">
                  <span className="block h-1 overflow-hidden rounded-full bg-white/30">
                    {n === i && <motion.span key={i} className="block h-full bg-tangedu" initial={{ width: 0 }} animate={{ width: '100%' }} transition={{ duration: 6, ease: 'linear' }} />}
                  </span>
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

function Ribbon() {
  const words = ['Bathukamma', 'Telanganam', 'Kolatam', 'Jammi Pooja', 'Pickleball', 'Health Camps', 'Youth Programs', 'Charity']
  return (
    <div className="relative z-10 -my-5 -rotate-1 scale-105 bg-rani py-3 text-white shadow-xl">
      <Marquee>
        {words.map((w) => <span key={w} className="flex items-center gap-6 pr-6 font-display text-2xl font-bold whitespace-nowrap">{w}<Bud className="size-4 text-tangedu" /></span>)}
      </Marquee>
    </div>
  )
}

function About() {
  const stats = [
    [new Date().getFullYear() - 2009, 'years in Ohio'],
    [executive.length, 'committee teams'],
    [trustees.length, 'trustees'],
    [pastPresidents.length, 'past presidents'],
  ]
  return (
    <section className="py-24 sm:py-32">
      <div className="wrap grid items-center gap-16 lg:grid-cols-2">
        <div>
          <Heading eyebrow="Who we are" title="Rooted in Telangana, blooming in Ohio" />
          <Reveal>
            <p className="mt-6 text-lg leading-8 text-soft">{intro}</p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Button to="/vision-mission">Vision & Mission</Button>
              <Button to="/goals" tone="outline">Our goals</Button>
            </div>
          </Reveal>
        </div>
        <Reveal x={40} y={0} className="relative mx-auto aspect-square w-full max-w-[520px]">
          <Bud className="absolute inset-0 size-full animate-spin-slow text-lilac" />
          <img src="/img/image-1.jpg" alt="Flower idol and members gathered for Bathukamma" className="absolute inset-[13%] size-[74%] rounded-full border-8 border-white object-cover object-left shadow-2xl" />
          <img src="/img/cta.png" alt="CTA seal" className="absolute bottom-2 right-2 w-1/4 animate-sway rounded-full bg-white p-1 shadow-xl" />
        </Reveal>
      </div>
      <div className="wrap mt-20 grid grid-cols-2 gap-4 lg:grid-cols-4">
        {stats.map(([n, label], i) => (
          <Reveal key={label} delay={i * 0.08}>
            <div className={`rounded-3xl p-6 sm:p-8 ${['bg-plum text-white', 'bg-tangedu text-night', 'bg-blue text-white', 'bg-jammi text-white'][i]} ${i % 2 ? 'rounded-tl-[4rem]' : 'rounded-br-[4rem]'}`}>
              <p className="sr-only">{n} {label}</p>
              <p className="font-display text-5xl font-extrabold sm:text-7xl" aria-hidden="true"><Counter to={n} /></p>
              <p className="mt-1 font-semibold" aria-hidden="true">{label}</p>
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  )
}

/* Goals slide sideways while the page scrolls down, on every screen size */
function GoalsRail() {
  const ref = useRef(null)
  const track = useRef(null)
  const [dist, setDist] = useState(0)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end end'] })
  const x = useTransform(scrollYProgress, (v) => -v * dist)
  useEffect(() => {
    const rail = track.current
    const measure = () => rail.isConnected && setDist(Math.max(0, rail.scrollWidth - rail.parentElement.clientWidth))
    const ro = new ResizeObserver(measure)
    ro.observe(rail)
    ro.observe(rail.parentElement)
    return () => ro.disconnect()
  }, [])
  // Keyboard users: bring a focused goal into view by scrolling the page to match
  const reveal = (e) => {
    const top = ref.current.getBoundingClientRect().top + window.scrollY
    window.scrollTo({ top: top + Math.min(dist, e.currentTarget.offsetLeft), behavior: 'smooth' })
  }
  const tone = ['bg-tangedu text-night', 'bg-rani text-white', 'bg-white text-plum', 'bg-blue text-white', 'bg-jammi text-white']
  return (
    <section ref={ref} className="relative bg-plum" style={{ height: `calc(100svh + ${dist}px)` }}>
      <div className="sticky top-0 flex h-svh flex-col justify-center overflow-hidden pt-16 md:pt-[68px] short:pt-14">
        <div className="wrap mb-6 flex flex-wrap items-end justify-between gap-4 tall:mb-10 short:mb-3 short:items-center [&_h2]:short:text-2xl [&_p]:short:hidden">
          <Heading light eyebrow="What we work toward" title="Our goals" />
          <Button to="/goals" tone="light" className="short:!py-2">Read all goals</Button>
        </div>
        <div className="wrap">
          <motion.ol ref={track} style={{ x }} className="relative flex w-max gap-4 sm:gap-5">
            {goals.map((g, i) => (
              <li key={g} tabIndex={0} onFocus={reveal}
                className={`flex h-[min(20rem,52svh)] w-[min(19rem,75vw)] shrink-0 flex-col justify-between gap-2 rounded-[2rem] rounded-tr-[5rem] p-6 sm:p-7 short:h-[min(15rem,62svh)] short:w-80 short:p-5 ${tone[i % tone.length]}`}>
                <span className="font-display text-5xl font-extrabold opacity-75 sm:text-6xl short:text-3xl">{String(i + 1).padStart(2, '0')}</span>
                <p className="text-base font-medium leading-7 max-[22rem]:text-sm max-[22rem]:leading-6 sm:text-lg short:text-sm short:leading-6">{g}</p>
              </li>
            ))}
          </motion.ol>
        </div>
      </div>
    </section>
  )
}

function Presidents() {
  return (
    <section className="py-24 sm:py-32">
      <div className="wrap">
        <Heading center eyebrow="Leadership" title="Meet our Presidents">The people steering Columbus Telangana Association today.</Heading>
        <div className="mx-auto mt-14 grid max-w-4xl gap-6 sm:grid-cols-2">
          {presidents.map((p, i) => (
            <Reveal key={p.name} delay={i * 0.15} className={i ? 'sm:mt-16' : ''}>
              <figure className="group relative aspect-[3/4] overflow-hidden rounded-[2.5rem] bg-lilac">
                <img src={p.img} alt={p.name} loading="lazy" className="size-full object-cover object-top transition duration-[1200ms] group-hover:scale-105" />
                <figcaption className="absolute inset-x-3 bottom-3 rounded-[1.75rem] bg-white/95 p-5 transition duration-500 group-hover:bg-plum group-hover:text-white">
                  <p className="font-display text-xl font-bold">{p.name}</p>
                  <p className="text-sm font-semibold text-rani group-hover:text-tangedu">President</p>
                </figcaption>
              </figure>
            </Reveal>
          ))}
        </div>
        <div className="mt-12 text-center"><Button to="/executive-committee" tone="outline">Meet the committee</Button></div>
      </div>
    </section>
  )
}

function Events() {
  return (
    <section className="bg-lilac py-24 sm:py-32">
      <div className="wrap">
        <div className="mb-12 flex flex-wrap items-end justify-between gap-6">
          <Heading eyebrow="What’s on" title="Latest events" />
          <Button to="/events">View all events</Button>
        </div>
        <div className="grid gap-6 xl:grid-cols-2">
          {events.map((e, i) => <EventTicket key={e.slug} event={e} delay={i * 0.12} />)}
        </div>
      </div>
    </section>
  )
}

function Telanganam() {
  const ref = useRef(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'center center'] })
  const clipPath = useTransform(scrollYProgress, [0, 1], ['inset(18% 14% round 4rem)', 'inset(0% 0% round 0rem)'])
  const y = useTransform(scrollYProgress, [0, 1], ['-8%', '0%'])
  return (
    <section ref={ref}>
      <motion.div style={{ clipPath }} className="relative grid min-h-[34rem] place-items-center overflow-hidden bg-night text-center text-white">
        <motion.img style={{ y }} src="/img/1.jpg" alt="" className="absolute inset-0 size-full scale-110 object-cover" />
        <div className="absolute inset-0 bg-night/70" />
        <div className="relative px-5 py-20">
          <p className="font-semibold text-tangedu">Telanganam 2018</p>
          <h2 className="mt-2 text-[clamp(3rem,12vw,9rem)] font-extrabold leading-none">Telanganam</h2>
          <p className="mx-auto mt-4 max-w-md text-white/80">Columbus Telangana Association Bathukamma Sambaralu</p>
          <a href="https://www.youtube.com/watch?v=ipYT1b0gIW4" target="_blank" rel="noreferrer" aria-label="Play the Telanganam 2018 video"
            className="relative mx-auto mt-8 grid size-24 place-items-center rounded-full bg-tangedu text-night transition hover:scale-110">
            <span className="absolute inset-0 animate-ping rounded-full bg-tangedu/40" />
            <Play size={32} fill="currentColor" className="relative ml-1" />
          </a>
        </div>
      </motion.div>
    </section>
  )
}

function Moments() {
  return (
    <section className="py-24 sm:py-32">
      <div className="wrap mb-10 flex flex-wrap items-end justify-between gap-6">
        <Heading eyebrow="Gallery" title="Moments we share" />
        <Button to="/gallery" tone="outline">Open gallery</Button>
      </div>
      <Marquee>
        {gallery.map((g, i) => (
          <Link key={g} to="/gallery" className="mr-5 block shrink-0" aria-label={`Open gallery, photo ${i + 1}`}>
            <img src={g} alt="" loading="lazy" className={`h-56 w-auto rounded-3xl object-cover transition duration-500 hover:rotate-2 hover:scale-95 sm:h-80 ${i % 2 ? 'rounded-t-[8rem]' : ''}`} />
          </Link>
        ))}
      </Marquee>
    </section>
  )
}

function SponsorWall() {
  const [tab, setTab] = useState(1)
  return (
    <section className="bg-white py-24 sm:py-32">
      <div className="wrap">
        <Heading center eyebrow="Our sponsors" title="Powered by community support" />
        <div role="group" aria-label="Sponsor level" className="mt-10 flex flex-wrap justify-center gap-2">
          {sponsorTiers.map((t, i) => (
            <button key={t.tier} aria-pressed={tab === i} onClick={() => setTab(i)} className={`relative rounded-full px-5 py-2.5 text-sm font-semibold ${tab === i ? 'text-white' : 'text-plum hover:bg-mist'}`}>
              {tab === i && <motion.span layoutId="tier" className="absolute inset-0 rounded-full bg-plum" transition={{ type: 'spring', bounce: 0.2 }} />}
              <span className="relative">{t.tier}</span>
            </button>
          ))}
        </div>
        <ul key={tab} className="mt-10 flex min-h-32 flex-wrap justify-center gap-4">
          {sponsorTiers[tab].items.map((s, i) => (
            <motion.li key={s.img} initial={{ opacity: 0, rotateX: -70, y: 30 }} animate={{ opacity: 1, rotateX: 0, y: 0 }} transition={{ delay: i * 0.06, duration: 0.6, ease }}
              className="grid h-28 w-40 place-items-center rounded-2xl border-2 border-lilac bg-white p-4 sm:w-48">
              <img src={s.img} alt={`${sponsorTiers[tab].tier} sponsor ${i + 1}`} loading="lazy" className="max-h-full max-w-full object-contain" />
            </motion.li>
          ))}
        </ul>
        <div className="mt-12 text-center"><Button to="/sponsors">All sponsors</Button></div>
      </div>
    </section>
  )
}

function Join() {
  return (
    <section className="py-24">
      <Reveal className="wrap">
        <div className="relative overflow-hidden rounded-[2.5rem] rounded-tl-[8rem] bg-tangedu p-8 text-night sm:p-16">
          <Bud className="absolute -bottom-24 -right-16 size-96 animate-spin-slow text-white/40" />
          <div className="relative max-w-2xl">
            <h2 className="text-4xl font-extrabold leading-none sm:text-6xl">A membership that pays for itself</h2>
            <p className="mt-5 text-lg">Discounted event tickets, members-only workshops and savings on dental care, tuition, restaurants and groceries.</p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Button to="/become-a-member">Join CTA</Button>
              <Button to="/member-benefits" tone="outline">See benefits</Button>
            </div>
          </div>
        </div>
      </Reveal>
    </section>
  )
}

export default function Home() {
  return (
    <>
      <Hero /><Ribbon /><About /><GoalsRail /><Presidents /><Events /><Telanganam /><Moments /><SponsorWall /><Join />
    </>
  )
}
