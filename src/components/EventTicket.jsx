import { Link } from 'react-router-dom'
import { Clock, MapPin } from 'lucide-react'
import { isPast } from '../data/events.js'
import { Button, Reveal } from './ui.jsx'

export default function EventTicket({ event, delay = 0 }) {
  const d = new Date(`${event.date}T12:00:00`)
  return (
    <Reveal delay={delay} className="h-full">
      <article className="group grid h-full overflow-hidden rounded-[2rem] bg-white text-text shadow-xl shadow-night/10 transition duration-500 hover:-translate-y-2 sm:grid-cols-[minmax(0,210px)_1fr]">
        <Link to={`/events/${event.slug}`} className="relative block overflow-hidden" tabIndex={-1} aria-hidden="true">
          <img src={event.img} alt="" loading="lazy" className="h-72 w-full object-cover object-top transition duration-700 group-hover:scale-110 sm:absolute sm:inset-0 sm:h-full" />
        </Link>
        <div className="relative flex flex-col border-t-2 border-dashed border-lilac p-6 sm:border-l-2 sm:border-t-0 sm:p-7">
          <div className="flex items-end justify-between gap-3">
            <p className="font-display leading-none text-plum">
              <span className="text-6xl font-extrabold">{d.getDate()}</span>
              <span className="ml-2 text-lg font-bold text-rani">{d.toLocaleString('en-US', { month: 'short' })} {d.getFullYear()}</span>
            </p>
            <span className={`rounded-full px-3 py-1 text-xs font-semibold ${isPast(event) ? 'bg-lilac text-soft' : 'bg-jammi text-white'}`}>{isPast(event) ? 'Completed' : 'Upcoming'}</span>
          </div>
          <h3 className="mt-4 text-2xl font-bold leading-tight text-plum">
            <Link to={`/events/${event.slug}`} className="hover:text-rani">{event.title}</Link>
          </h3>
          <p className="mt-3 flex gap-2 text-sm text-soft"><Clock size={16} className="mt-0.5 shrink-0 text-blue" />{event.time}</p>
          <p className="mt-1.5 flex gap-2 text-sm text-soft"><MapPin size={16} className="mt-0.5 shrink-0 text-blue" />{event.location}</p>
          <p className="mt-3 line-clamp-3 text-sm leading-6 text-soft">{event.summary}</p>
          <div className="mt-auto pt-5"><Button to={`/events/${event.slug}`} tone="outline">Event details</Button></div>
        </div>
      </article>
    </Reveal>
  )
}
