import { useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { motion } from 'motion/react'
import { Calendar, Clock, MapPin, Ticket } from 'lucide-react'
import { events, isPast } from '../data/events.js'
import PageHero from '../components/PageHero.jsx'
import EventTicket from '../components/EventTicket.jsx'
import { Button, Reveal } from '../components/ui.jsx'
import { NotFound } from './Misc.jsx'

export function Events() {
  const [filter, setFilter] = useState('All')
  const list = events.filter((e) => filter === 'All' || (filter === 'Completed') === isPast(e))
  return (
    <>
      <PageHero title="All Events" lede="Festivals, sports and community programs from CTA." />
      <section className="py-16 sm:py-24">
        <div className="wrap">
          <div role="group" aria-label="Filter events" className="mb-10 flex gap-2">
            {['All', 'Upcoming', 'Completed'].map((f) => (
              <button key={f} aria-pressed={filter === f} onClick={() => setFilter(f)} className={`rounded-full px-5 py-2 text-sm font-semibold ${filter === f ? 'bg-plum text-white' : 'bg-white text-plum hover:bg-lilac'}`}>{f}</button>
            ))}
          </div>
          <div className="grid gap-6 xl:grid-cols-2">{list.map((e, i) => <EventTicket key={e.slug} event={e} delay={i * 0.1} />)}</div>
          {!list.length && <p className="rounded-3xl bg-white p-10 text-center text-soft">No {filter.toLowerCase()} events right now. Please check back soon.</p>}
        </div>
      </section>
    </>
  )
}

export function EventDetail() {
  const { slug } = useParams()
  const e = events.find((x) => x.slug === slug)
  if (!e) return <NotFound />
  const past = isPast(e)
  const facts = [[Calendar, 'Date', e.dateLong], [Clock, 'Time', e.time], [MapPin, 'Location', e.location],
    [Ticket, 'Registration', past ? 'This event has taken place' : e.regUrl ? 'Open now' : 'Registration link coming soon']]
  return (
    <>
      <PageHero title={e.title} />
      <section className="py-16 sm:py-24">
        <div className="wrap grid items-start gap-12 lg:grid-cols-[minmax(0,26rem)_1fr]">
          <Reveal className="lg:sticky lg:top-28">
            <img src={e.img} alt={`${e.title} flyer`} className="mx-auto w-full max-w-md rounded-[2rem] lg:max-h-[calc(100svh-9rem)] lg:w-auto lg:max-w-full shadow-2xl shadow-night/30 transition duration-500 hover:rotate-1" />
          </Reveal>
          <div>
            <dl className="grid gap-4 sm:grid-cols-2">
              {facts.map(([Icon, k, v], i) => (
                <motion.div key={k} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 + i * 0.08 }} className="rounded-3xl bg-white p-5">
                  <dt className="flex items-center gap-2 text-sm font-semibold text-rani"><Icon size={16} />{k}</dt>
                  <dd className="mt-2 font-semibold text-plum">{v}</dd>
                </motion.div>
              ))}
            </dl>
            <p className="mt-10 text-lg leading-8 text-soft">{e.summary}</p>
            {e.highlights && (
              <>
                <h2 className="mt-10 text-2xl font-bold text-plum">Event highlights</h2>
                <ul className="mt-4 flex flex-wrap gap-2.5">
                  {e.highlights.map((h, i) => (
                    <motion.li key={h} initial={{ opacity: 0, scale: 0.7 }} whileInView={{ opacity: 1, scale: 1 }} viewport={{ once: true }} transition={{ delay: i * 0.08 }} whileHover={{ y: -4 }}
                      className="rounded-full border-2 border-lilac bg-white px-5 py-2.5 font-semibold text-plum">{h}</motion.li>
                  ))}
                </ul>
              </>
            )}
            {e.after && <p className="mt-10 rounded-3xl bg-lilac p-7 font-display text-xl leading-8 text-plum">{e.after}</p>}
            <div className="mt-10 flex flex-wrap gap-3">
              {e.regUrl && !past && <Button href={e.regUrl} tone="yellow">Register now</Button>}
              <Button to="/events" tone="outline">All events</Button>
              <Link to="/contact" className="self-center px-3 text-sm font-semibold text-blue underline underline-offset-4">Questions? Contact us</Link>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
