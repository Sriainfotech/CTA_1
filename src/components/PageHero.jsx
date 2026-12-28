import { Link } from 'react-router-dom'
import { motion } from 'motion/react'
import { Bud, SplitText, ease } from './ui.jsx'

export default function PageHero({ title, crumb, lede, image = '/img/Bathukamma_image.jpg' }) {
  return (
    <section className="relative overflow-hidden bg-night pt-28 text-white sm:pt-36 lg:pt-40 short:!pt-20">
      <Bud className="absolute -left-24 -top-10 size-96 animate-spin-slow text-plum/60" />
      <div className="wrap relative grid items-end gap-10 pb-14 sm:pb-20 lg:grid-cols-[1.3fr_1fr]">
        <div>
          <nav aria-label="Breadcrumb" className="mb-5 flex flex-wrap items-center gap-2 text-sm text-white/60">
            <Link to="/" className="hover:text-tangedu">Home</Link>
            <Bud className="size-2.5 text-rani" />
            <span aria-current="page" className="text-white">{crumb || title}</span>
          </nav>
          <h1 className="text-[clamp(2.5rem,min(11vw,14svh),6rem)] font-extrabold leading-[0.95] tracking-tight break-words">
            <SplitText text={title} delay={0.2} />
          </h1>
          {lede && <p className="mt-6 max-w-xl text-lg leading-8 text-white/70">{lede}</p>}
        </div>
        <motion.div className="aspect-[16/9] overflow-hidden rounded-[2rem] rounded-tr-[8rem] ring-1 ring-white/15"
          initial={{ clipPath: 'inset(100% 0% 0% 0%)' }} animate={{ clipPath: 'inset(0% 0% 0% 0%)' }} transition={{ duration: 1.2, delay: 0.25, ease }}>
          <motion.img src={image} alt="" className="size-full object-cover" initial={{ scale: 1.35 }} animate={{ scale: 1 }} transition={{ duration: 2, ease }} />
        </motion.div>
      </div>
      <div className="tiers" />
    </section>
  )
}
