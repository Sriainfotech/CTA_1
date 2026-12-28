import { useMemo } from 'react'
import { motion, useReducedMotion } from 'motion/react'

const tones = ['#ffc53d', '#e2367a', '#ff8a3d', '#ffffff']

/* A light shower of flower petals */
export default function Petals({ count = 22 }) {
  const reduced = useReducedMotion()
  const petals = useMemo(() => Array.from({ length: count }, (_, i) => ({
    left: (i * 137.5) % 100, size: 7 + (i % 4) * 3, delay: (i % 11) * 0.9, time: 9 + (i % 5) * 2, color: tones[i % tones.length],
  })), [count])
  if (reduced) return null
  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
      {petals.map((p, i) => (
        <motion.span key={i} className="absolute rounded-[100%_0_100%_0]"
          style={{ left: `${p.left}%`, width: p.size, height: p.size, background: p.color }}
          initial={{ top: '-5%', opacity: 0 }}
          animate={{ top: '105%', x: [0, 30, -20, 25], rotate: 540, opacity: [0, 0.9, 0.9, 0] }}
          transition={{ duration: p.time, delay: p.delay, repeat: Infinity, ease: 'linear' }} />
      ))}
    </div>
  )
}
