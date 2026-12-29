import { Link } from 'react-router-dom'
import { ArrowRight, Mail, MapPin, Phone } from 'lucide-react'
import { contact } from '../data/site.js'
import PageHero from '../components/PageHero.jsx'
import { Bud, Button, Reveal } from '../components/ui.jsx'
import { FormStatus, Honeypot, useSubmit } from '../components/form.jsx'

export function Contact() {
  const [status, send] = useSubmit('Website contact message')
  return (
    <>
      <PageHero title="Let’s talk" crumb="Contact" lede={contact.why} />
      <section className="py-16 sm:py-24">
        <div className="wrap grid gap-8 lg:grid-cols-[1fr_1.3fr]">
          <ul className="space-y-4">
            {[[MapPin, 'Our location', contact.address, null, 'bg-plum'], [Mail, 'Email', contact.email, `mailto:${contact.email}`, 'bg-blue'], [Phone, 'Front Desk', contact.phone, `tel:+1${contact.phone.replace(/\D/g, '')}`, 'bg-jammi']].map(([Icon, k, v, href, bg], i) => (
              <li key={k}>
                <Reveal x={-30} y={0} delay={i * 0.1}>
                  <div className={`group flex items-center gap-5 rounded-3xl p-7 text-white ${bg}`}>
                    <Icon size={32} strokeWidth={1.5} className="shrink-0 transition group-hover:scale-125" />
                    <div className="min-w-0 break-words"><p className="text-sm">{k}</p>{href ? <a href={href} className="text-lg font-semibold hover:underline">{v}</a> : <p className="text-lg font-semibold">{v}</p>}</div>
                  </div>
                </Reveal>
              </li>
            ))}
          </ul>
          <Reveal>
            <form onSubmit={(e) => { e.preventDefault(); send(e.currentTarget) }} className="space-y-4 rounded-[2rem] bg-white p-6 shadow-xl shadow-night/10 sm:p-10">
              <h2 className="text-3xl font-bold text-plum">Contact us</h2>
              <div className="grid gap-4 sm:grid-cols-2">
                <label className="block text-sm font-semibold">Name<input name="name" required autoComplete="name" className="field mt-1.5" /></label>
                <label className="block text-sm font-semibold">Email<input name="email" type="email" required autoComplete="email" className="field mt-1.5" /></label>
              </div>
              <label className="block text-sm font-semibold">Comment<textarea name="comments" rows="6" required className="field mt-1.5" /></label>
              <Honeypot />
              <Button type="submit" disabled={status === 'sending'}>{status === 'sending' ? 'Sending…' : 'Send message'}</Button>
              <FormStatus status={status} />
            </form>
          </Reveal>
        </div>
      </section>
    </>
  )
}

export function Donate() {
  const cards = [['Become a member', '/become-a-member', 'Join CTA and enjoy member benefits.', 'bg-tangedu'], ['Sponsor an event', '/sponsors', 'See who already supports CTA.', 'bg-jammi text-white'], ['Get in touch', '/contact', 'Ask how you can help.', 'bg-rani text-white']]
  return (
    <>
      <PageHero title="Support CTA" crumb="Donate Now" image="/img/image-1.jpg" />
      <section className="py-20 sm:py-28">
        <Reveal className="wrap !max-w-4xl text-center">
          <p className="font-display text-2xl font-bold leading-snug text-plum sm:text-4xl">{contact.why}</p>
          <p className="mx-auto mt-6 max-w-2xl text-lg leading-8 text-soft">CTA is a non-profit organization, and donations to CTA should be eligible for tax benefit. Your support helps us organize more cultural events, celebrate Telangana festivals and run charity and community service programs.</p>
        </Reveal>
        <div className="wrap mt-14 grid gap-5 md:grid-cols-3">
          {cards.map(([t, to, d, c], i) => (
            <Reveal key={t} delay={i * 0.12}>
              <Link to={to} className={`group relative block overflow-hidden rounded-[2rem] rounded-tr-[5rem] p-8 transition duration-500 hover:-translate-y-2 ${c}`}>
                <Bud className="absolute -bottom-10 -right-10 size-40 text-white/25 transition duration-700 group-hover:rotate-90 group-hover:scale-150" />
                <h2 className="text-2xl font-bold">{t}</h2>
                <p className="mt-2">{d}</p>
                <ArrowRight className="mt-10 transition group-hover:translate-x-3" />
              </Link>
            </Reveal>
          ))}
        </div>
      </section>
    </>
  )
}

export function Login() {
  return (
    <section className="relative grid min-h-dvh place-items-center overflow-hidden bg-night px-5 pb-16 pt-32">
      <Bud className="absolute -left-40 -top-20 size-[34rem] animate-spin-slow text-plum" />
      <Bud className="absolute -bottom-48 -right-40 size-[38rem] animate-spin-slow text-plum" />
      <Reveal className="relative w-full max-w-md">
        <div className="overflow-hidden rounded-[2rem] bg-white text-center">
          <div className="tiers" />
          <div className="p-8 sm:p-10">
            <img src="/img/Round-CTA-Logo4.png" alt="Columbus Telangana Association" className="mx-auto w-56" />
            <h1 className="mt-6 text-3xl font-bold text-plum">Member login</h1>
            <p className="mt-4 text-soft">Online member login is not available yet. For help with your membership, please contact us.</p>
            <div className="mt-8 flex flex-wrap justify-center gap-3">
              <Button to="/contact">Contact us</Button>
              <Button to="/become-a-member" tone="outline">Become a member</Button>
            </div>
          </div>
        </div>
      </Reveal>
    </section>
  )
}

export function NotFound() {
  return (
    <section className="grid min-h-dvh place-items-center bg-night px-5 pt-24 text-center text-white">
      <div>
        <p className="flex items-center justify-center gap-3 font-display text-8xl font-extrabold sm:text-[12rem]">4<Bud className="size-20 animate-spin-slow text-rani sm:size-40" />4</p>
        <h1 className="my-6 text-2xl font-bold">Page not found</h1>
        <Button to="/" tone="yellow">Back to home</Button>
      </div>
    </section>
  )
}
