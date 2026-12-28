import { useRef } from 'react'
import { motion, useScroll, useTransform } from 'motion/react'
import { goals, mission, vision } from '../data/site.js'
import PageHero from '../components/PageHero.jsx'
import { Bud, Button, Reveal } from '../components/ui.jsx'

/* Each word lights up as the reader scrolls */
function ScrollText({ text, className }) {
  const ref = useRef(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 0.85', 'end 0.45'] })
  const words = text.split(' ')
  return (
    <p ref={ref} className={className}>
      {words.map((w, i) => <Word key={i} p={scrollYProgress} range={[i / words.length, (i + 1) / words.length]}>{w}</Word>)}
    </p>
  )
}
function Word({ p, range, children }) {
  const opacity = useTransform(p, range, [0.15, 1])
  return <><motion.span style={{ opacity }}>{children}</motion.span>{' '}</>
}

export function Vision() {
  return (
    <>
      <PageHero title="Vision & Mission" lede="The purpose behind everything we organize." />
      {[['Our Vision', vision, '/img/1.jpg', 'bg-mist'], ['Our Mission', mission, '/img/background.jpg', 'bg-lilac']].map(([label, text, img, bg], i) => (
        <section key={label} className={`${bg} py-24 sm:py-32`}>
          <div className="wrap grid items-center gap-12 lg:grid-cols-[1fr_1.4fr]">
            <Reveal className={i ? 'lg:order-2' : ''}>
              <img src={img} alt="" className="aspect-square w-full rounded-full border-8 border-white object-cover shadow-2xl" />
            </Reveal>
            <div>
              <h2 className="mb-6 flex items-center gap-3 text-2xl font-bold text-rani"><Bud className="size-6" />{label}</h2>
              <ScrollText text={text} className="font-display text-3xl font-bold leading-tight text-plum sm:text-5xl" />
            </div>
          </div>
        </section>
      ))}
    </>
  )
}

export function Goals() {
  const tone = ['bg-plum text-white', 'bg-tangedu text-night', 'bg-blue text-white', 'bg-rani text-white', 'bg-jammi text-white']
  return (
    <>
      <PageHero title="Our Goals" lede="What Columbus Telangana Association works toward, every year." image="/img/background.jpg" />
      <section className="py-20 sm:py-28">
        {/* Cards stack like the tiers of a Bathukamma */}
        <ol className="wrap !max-w-3xl">
          {goals.map((g, i) => (
            <li key={g} className="sticky mb-8 top-[calc(5rem+var(--i)*min(0.9rem,1.1svh))] md:top-[calc(7rem+var(--i)*min(0.9rem,1.1svh))] short:top-[calc(4rem+var(--i)*0.3rem)]" style={{ '--i': i }}>
              <div className={`flex min-h-44 flex-col items-start justify-center gap-3 rounded-[2rem] p-6 shadow-[0_-8px_30px_-12px_rgb(36_9_33/.4)] min-[30rem]:flex-row min-[30rem]:items-center min-[30rem]:gap-5 sm:gap-8 sm:p-10 short:min-h-32 short:p-5 ${tone[i % 5]}`}>
                <span className="font-display text-5xl font-extrabold opacity-45 sm:text-7xl short:text-4xl">{String(i + 1).padStart(2, '0')}</span>
                <p className="text-base font-medium leading-7 sm:text-2xl sm:leading-9 short:text-base short:leading-6">{g}</p>
              </div>
            </li>
          ))}
        </ol>
        <div className="mt-10 text-center"><Button to="/become-a-member">Help us get there</Button></div>
      </section>
    </>
  )
}
