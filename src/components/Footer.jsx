import { Link } from 'react-router-dom'
import { ArrowUp, Mail, MapPin, Phone } from 'lucide-react'
import { contact, nav, social, telugu } from '../data/site.js'
import { Button, Marquee, Bud } from './ui.jsx'

const links = nav.flatMap((n) => n.children || [n]).concat({ label: 'Donate', to: '/donate' })

export default function Footer({ onSubscribe }) {
  return (
    <footer className="relative overflow-hidden bg-night text-white/70">
      <div className="tiers" />
      <Marquee className="border-b border-white/10 py-6">
        {['బతుకమ్మ', 'Telanganam', 'తెలంగాణ', 'Bathukamma', telugu, 'Since 2009'].map((w) => (
          <span key={w} className="flex items-center gap-8 pr-8 font-display font-telugu text-4xl font-bold whitespace-nowrap text-white/90 sm:text-6xl">
            {w} <Bud className="size-7 text-rani" />
          </span>
        ))}
      </Marquee>

      <div className="wrap grid gap-12 py-16 md:grid-cols-2 xl:grid-cols-[1.3fr_1fr_1fr_1fr]">
        <div>
          <img src="/img/cta.png" alt="CTA" className="size-24 rounded-full bg-white p-1" />
          <p className="mt-5 font-display text-2xl font-bold text-white">Columbus Telangana Association</p>
          <p className="font-telugu text-lg text-sky">{telugu}</p>
          <p className="mt-4 leading-7">{contact.why}</p>
          <div className="mt-6"><Button tone="yellow" onClick={onSubscribe}>Subscribe for updates</Button></div>
        </div>

        <div>
          <h2 className="mb-5 text-lg font-bold text-white">Explore</h2>
          <ul className="space-y-2 text-sm">
            {links.map((l) => <li key={l.to}><Link to={l.to} className="inline-block transition hover:translate-x-1.5 hover:text-tangedu">{l.label}</Link></li>)}
          </ul>
        </div>

        <div>
          <h2 className="mb-5 text-lg font-bold text-white">Reach us</h2>
          <ul className="space-y-4 text-sm">
            <li className="flex gap-3"><MapPin size={18} className="shrink-0 text-rani" />{contact.address}</li>
            <li className="flex gap-3"><Phone size={18} className="shrink-0 text-rani" /><a href={`tel:+1${contact.phone.replace(/\D/g, '')}`} className="hover:text-tangedu">Front Desk: {contact.phone}</a></li>
            <li className="flex gap-3"><Mail size={18} className="shrink-0 text-rani" /><a href={`mailto:${contact.email}`} className="hover:text-tangedu">{contact.email}</a></li>
          </ul>
          <div className="mt-6 flex flex-wrap gap-2">
            {Object.entries(social).map(([n, url]) => <a key={n} href={url} target="_blank" rel="noreferrer" className="rounded-full border border-white/20 px-4 py-2 text-sm transition hover:border-tangedu hover:text-tangedu">{n}</a>)}
          </div>
        </div>

        <div>
          <h2 className="mb-5 text-lg font-bold text-white">Watch</h2>
          <iframe title="CTA Ohio YouTube channel, latest uploads" src="https://www.youtube-nocookie.com/embed/videoseries?list=UUMLZaWJoDZ2j96JUZMjyxaQ"
            loading="lazy" referrerPolicy="strict-origin-when-cross-origin" allow="encrypted-media; picture-in-picture; fullscreen" allowFullScreen
            className="aspect-video w-full rounded-2xl border-0 bg-white/5" />
          <h2 className="mb-3 mt-6 text-lg font-bold text-white">Get the app</h2>
          <div className="flex flex-wrap gap-3">
            <a href="https://play.google.com/store/apps/developer?id=CTAOHIO" target="_blank" rel="noreferrer"><img src="/img/google-play.png" alt="Get it on Google Play" className="h-11 rounded-lg transition hover:-translate-y-1" /></a>
            <a href="https://itunes.apple.com/us/app/cta-ohio/id1462551792" target="_blank" rel="noreferrer"><img src="/img/App-Store.png" alt="Download on the App Store" className="h-11 rounded-lg transition hover:-translate-y-1" /></a>
          </div>
        </div>
      </div>

      <div className="wrap flex flex-col items-center justify-between gap-4 border-t border-white/10 py-6 text-center text-xs sm:flex-row sm:text-left">
        <p>Columbus Telangana Association Copyrights © 2026 All Rights Reserved. Developed by <a href="https://www.sriainfotech.com/" target="_blank" rel="noreferrer" className="text-tangedu underline underline-offset-2 hover:no-underline">SriaInfotech PVT.LTD</a></p>
        <button onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })} className="flex items-center gap-2 rounded-full bg-white/10 px-4 py-2 hover:bg-tangedu hover:text-night">
          Back to top <ArrowUp size={14} />
        </button>
      </div>
    </footer>
  )
}
