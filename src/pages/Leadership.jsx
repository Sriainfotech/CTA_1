import { useState } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import { ChevronLeft, ChevronRight } from 'lucide-react'
import { advisory, executive, pastPresidents, trustees } from '../data/team.js'
import PageHero from '../components/PageHero.jsx'
import { ease } from '../components/ui.jsx'

const hasPhoto = (img) => !/CTAlogo|ctalogo|user\.png/i.test(img)
const tones = ['bg-plum', 'bg-blue', 'bg-rani', 'bg-jammi']

/* Photo, or initials when the person has no photo yet */
function Avatar({ person, i, className }) {
  if (hasPhoto(person.img)) return <img src={person.img} alt={person.name} loading="lazy" className={`object-cover object-top ${className}`} />
  const initials = person.name === 'TBD' ? '?' : person.name.split(' ').map((w) => w[0]).slice(0, 2).join('')
  return <span aria-hidden="true" className={`grid place-items-center font-display text-5xl font-extrabold text-white ${tones[i % 4]} ${className}`}>{initials}</span>
}

function People({ members }) {
  return (
    <ul className="grid grid-cols-2 gap-x-4 gap-y-10 md:grid-cols-3 lg:grid-cols-4">
      {members.map((m, i) => (
        <motion.li key={m.name + m.img} layout className="group text-center" initial={{ opacity: 0, scale: 0.85 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: Math.min(i * 0.04, 0.5), ease }}>
          <div className="relative mx-auto aspect-square w-full max-w-56">
            <span className="tiers absolute inset-0 !h-full rounded-full opacity-0 transition duration-500 group-hover:rotate-180 group-hover:opacity-100" />
            <div className="absolute inset-1.5 overflow-hidden rounded-full border-4 border-mist bg-lilac">
              <Avatar person={m} i={i} className="size-full transition duration-700 group-hover:scale-110" />
            </div>
          </div>
          <h3 className="mt-4 text-lg font-bold text-plum">{m.name === 'TBD' ? 'To be announced' : m.name}</h3>
          {m.role !== 'NA' && <p className="text-sm font-semibold text-rani">{m.role}</p>}
        </motion.li>
      ))}
    </ul>
  )
}

export function Executive() {
  const [team, setTeam] = useState('All')
  const shown = team === 'All' ? executive : executive.filter((t) => t.title === team)
  return (
    <>
      <PageHero title="Executive Committee" lede="The teams who plan, cook, decorate, photograph and run every CTA event." image="/img/background.jpg" />
      <section className="py-16 sm:py-24">
        <div className="wrap">
          <div role="group" aria-label="Filter by team" className="-mx-1 mb-14 flex gap-2 overflow-x-auto px-1 pb-3 md:flex-wrap">
            {['All', ...executive.map((t) => t.title)].map((t) => (
              <button key={t} aria-pressed={team === t} onClick={() => setTeam(t)}
                className={`shrink-0 rounded-full border-2 px-4 py-2 text-sm font-semibold transition ${team === t ? 'border-plum bg-plum text-white' : 'border-lilac bg-white text-plum hover:border-plum'}`}>{t}</button>
            ))}
          </div>
          {shown.map((t) => (
            <div key={t.title} className="mb-16 last:mb-0">
              <h2 className="mb-8 flex items-center gap-4 text-3xl font-bold text-plum">
                {t.title}<span className="h-px flex-1 bg-plum/15" /><span className="text-sm font-semibold text-soft">{t.members.length}</span>
              </h2>
              <People members={t.members} />
            </div>
          ))}
        </div>
      </section>
    </>
  )
}

const Board = ({ title, lede, members }) => (
  <>
    <PageHero title={title} lede={lede} image="/img/1.jpg" />
    <section className="py-20 sm:py-28"><div className="wrap"><People members={members} /></div></section>
  </>
)
export const Advisory = () => <Board title="Advisory Board" lede="Guidance from members who know CTA well." members={advisory} />
export const Trustees = () => <Board title="Board of Trustees" lede="Stewards of the association." members={trustees} />

export function PastPresidents() {
  const [i, setI] = useState(pastPresidents.length - 1)
  const p = pastPresidents[i]
  const step = (d) => setI((v) => (v + d + pastPresidents.length) % pastPresidents.length)
  return (
    <>
      <PageHero title="Past Presidents" lede="Every president who has led CTA since 2009." />
      <section className="py-16 sm:py-24">
        <div className="wrap">
          <div className="grid items-center gap-10 md:grid-cols-[minmax(0,380px)_1fr]">
            <div className="relative mx-auto aspect-[4/5] w-full max-w-sm overflow-hidden rounded-[2.5rem] rounded-tr-[9rem] bg-lilac">
              <AnimatePresence initial={false}>
                <motion.img key={p.img} src={p.img} alt={p.name} className="absolute inset-0 size-full object-cover object-top"
                  initial={{ clipPath: 'inset(0 0 0 100%)', scale: 1.2 }} animate={{ clipPath: 'inset(0 0 0 0%)', scale: 1 }} exit={{ opacity: 0.99 }} transition={{ duration: 0.8, ease }} />
              </AnimatePresence>
            </div>
            <div aria-live="polite">
              <motion.div key={i} initial={{ opacity: 0, y: 40 }} animate={{ opacity: 1, y: 0 }} transition={{ ease, duration: 0.7 }}>
                <p className="font-display text-6xl font-extrabold text-rani sm:text-8xl">{p.year}</p>
                <h2 className="mt-3 text-4xl font-bold text-plum sm:text-5xl">{p.name}</h2>
                <p className="mt-2 text-lg font-semibold text-soft">President</p>
              </motion.div>
              <div className="mt-8 flex gap-3">
                <button onClick={() => step(-1)} aria-label="Earlier president" className="grid size-12 place-items-center rounded-full border-2 border-plum text-plum hover:bg-plum hover:text-white"><ChevronLeft /></button>
                <button onClick={() => step(1)} aria-label="Later president" className="grid size-12 place-items-center rounded-full bg-plum text-white hover:bg-rani"><ChevronRight /></button>
              </div>
            </div>
          </div>

          <ol className="mt-16 grid grid-cols-3 gap-3 sm:grid-cols-4 md:grid-cols-6 xl:grid-cols-11">
            {pastPresidents.map((x, n) => (
              <li key={x.year}>
                <button onClick={() => setI(n)} aria-pressed={n === i} aria-label={`${x.name}, ${x.year}`} className="group w-full">
                  <img src={x.img} alt="" loading="lazy" className={`aspect-square w-full rounded-full object-cover object-top ring-4 transition ${n === i ? 'ring-rani' : 'opacity-60 ring-transparent group-hover:opacity-100'}`} />
                  <span className={`mt-2 block text-xs font-bold ${n === i ? 'text-rani' : 'text-soft'}`}>{x.year}</span>
                </button>
              </li>
            ))}
          </ol>
        </div>
      </section>
    </>
  )
}
