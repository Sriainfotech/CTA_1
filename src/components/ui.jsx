import { useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { animate, motion, useInView, useMotionValue, useReducedMotion, useSpring } from 'motion/react'
import { ArrowUpRight } from 'lucide-react'

export const ease = [0.16, 1, 0.3, 1]

export function Reveal({ children, className = '', delay = 0, x = 0, y = 40 }) {
  return (
    <motion.div className={className} initial={{ opacity: 0, x, y }} whileInView={{ opacity: 1, x: 0, y: 0 }}
      viewport={{ once: true, margin: '-60px' }} transition={{ duration: 0.8, delay, ease }}>
      {children}
    </motion.div>
  )
}

/* Words rise out of a mask, one after another */
export function SplitText({ text, className = '', delay = 0 }) {
  return (
    <motion.span className={className} initial="hidden" whileInView="show" viewport={{ once: true }}
      transition={{ staggerChildren: 0.07, delayChildren: delay }}>
      {text.split(' ').map((w, i) => (
        <span key={i}>
          <span className="inline-block overflow-hidden pb-[0.12em] -mb-[0.12em] align-bottom">
            <motion.span className="inline-block" variants={{ hidden: { y: '110%', rotate: 6 }, show: { y: 0, rotate: 0 } }}
              transition={{ duration: 0.9, ease }}>
              {w}
            </motion.span>
          </span>{' '}
        </span>
      ))}
    </motion.span>
  )
}

const tones = {
  yellow: 'bg-tangedu text-night before:bg-[#c2185b] hover:text-white',
  plum: 'bg-plum text-white before:bg-rani',
  outline: 'border-2 border-plum/25 text-plum before:bg-plum hover:text-white',
  light: 'border-2 border-white/35 text-white before:bg-white hover:text-night',
}

/* Button that leans toward the pointer; a colour bloom fills it on hover */
export function Button({ to, href, tone = 'plum', icon: Icon = ArrowUpRight, children, className = '', ...rest }) {
  const x = useSpring(useMotionValue(0), { stiffness: 200, damping: 15 })
  const y = useSpring(useMotionValue(0), { stiffness: 200, damping: 15 })
  const move = (e) => {
    const r = e.currentTarget.getBoundingClientRect()
    x.set((e.clientX - r.left - r.width / 2) * 0.18)
    y.set((e.clientY - r.top - r.height / 2) * 0.3)
  }
  const cls = `group relative isolate inline-flex items-center justify-center gap-2 overflow-hidden rounded-full px-6 py-3.5 text-sm font-semibold transition-colors duration-500 before:absolute before:-z-10 before:left-1/2 before:top-full before:aspect-square before:w-[140%] before:-translate-x-1/2 before:rounded-full before:transition-all before:duration-500 hover:before:-top-full ${tones[tone]} ${className}`
  const inner = <>{children}{Icon && <Icon size={17} className="transition-transform duration-300 group-hover:rotate-45" />}</>
  return (
    <motion.span className="inline-block" style={{ x, y }} onPointerMove={move} onPointerLeave={() => { x.set(0); y.set(0) }}>
      {to ? <Link to={to} className={cls} {...rest}>{inner}</Link>
        : href ? <a href={href} target="_blank" rel="noreferrer" className={cls} {...rest}>{inner}</a>
          : <button className={cls} {...rest}>{inner}</button>}
    </motion.span>
  )
}

export function Heading({ eyebrow, title, light = false, center = false, children }) {
  return (
    <div className={center ? 'mx-auto max-w-3xl text-center' : 'max-w-3xl'}>
      {eyebrow && (
        <p className={`mb-4 inline-flex items-center gap-2.5 rounded-full px-4 py-1.5 text-sm font-semibold ${light ? 'bg-white/10 text-tangedu' : 'bg-lilac text-plum'}`}>
          <Bud className="size-3.5" /> {eyebrow}
        </p>
      )}
      <h2 className={`text-4xl font-bold leading-[1.02] tracking-tight sm:text-6xl ${light ? 'text-white' : 'text-plum'}`}>
        <SplitText text={title} />
      </h2>
      {children && <p className={`mt-5 text-lg leading-8 ${light ? 'text-white/75' : 'text-soft'}`}>{children}</p>}
    </div>
  )
}

export function Bud({ className = '' }) {
  return (
    <svg viewBox="-10 -10 20 20" className={className} fill="currentColor" aria-hidden="true">
      {[0, 60, 120, 180, 240, 300].map((a) => <ellipse key={a} cy="-5.5" rx="3" ry="4.5" transform={`rotate(${a})`} />)}
    </svg>
  )
}

export function Counter({ to }) {
  const ref = useRef(null)
  const seen = useInView(ref, { once: true })
  const reduced = useReducedMotion()
  const [n, setN] = useState(0)
  useEffect(() => {
    if (!seen) return
    const c = animate(0, to, { duration: reduced ? 0 : 1.8, ease, onUpdate: (v) => setN(Math.round(v)) })
    return () => c.stop()
  }, [seen, to, reduced])
  return <span ref={ref}>{n}</span>
}

export function Marquee({ children, reverse = false, className = '' }) {
  return (
    <div className={`marquee overflow-hidden ${className}`}>
      <div className="flex w-max animate-marquee" style={reverse ? { animationDirection: 'reverse' } : undefined}>
        <div className="flex shrink-0 items-center">{children}</div>
        <div className="flex shrink-0 items-center" aria-hidden="true" inert>{children}</div>
      </div>
    </div>
  )
}
