import { sponsorTiers } from '../data/sponsors.js'
import PageHero from '../components/PageHero.jsx'
import { Bud, Button, Reveal } from '../components/ui.jsx'

const size = { Diamond: 'h-52 w-full max-w-md', Platinum: 'h-40 w-[calc(50%-0.5rem)] sm:w-64', Gold: 'h-36 w-[calc(50%-0.5rem)] sm:w-56', Silver: 'h-32 w-[calc(50%-0.5rem)] sm:w-48', Individual: 'h-28 w-[calc(50%-0.5rem)] sm:w-44' }
const dot = { Diamond: 'text-sky', Platinum: 'text-soft', Gold: 'text-tangedu', Silver: 'text-lilac', Individual: 'text-rani' }

export default function Sponsors() {
  return (
    <>
      <PageHero title="Our Sponsors" crumb="Sponsors" lede="The businesses and families who make every CTA event possible." image="/img/1.jpg" />
      {sponsorTiers.map((t, n) => (
        <section key={t.tier} className={`py-16 sm:py-20 ${n % 2 ? 'bg-lilac' : ''}`}>
          <div className="wrap text-center">
            <h2 className="mb-10 flex items-center justify-center gap-3 text-2xl min-[26rem]:text-3xl font-bold text-plum sm:text-4xl"><Bud className={`size-7 ${dot[t.tier]}`} />{t.tier} Sponsors</h2>
            <ul className="flex flex-wrap justify-center gap-4">
              {t.items.map((s, i) => {
                // Links that only point back to CTA itself are left unlinked
                const external = !/ctaohio\.org\/?$/.test(s.href)
                const Tag = external ? 'a' : 'div'
                return (
                  <li key={s.img} className={size[t.tier]}>
                    <Reveal delay={(i % 5) * 0.07} className="size-full">
                      <Tag {...(external && { href: s.href.startsWith('//') ? `https:${s.href}` : s.href, target: '_blank', rel: 'noreferrer' })}
                        className="grid size-full place-items-center rounded-3xl bg-white p-5 shadow-md shadow-night/5 transition duration-500 hover:-translate-y-2 hover:rotate-1 hover:shadow-2xl">
                        <img src={s.img} alt={`${t.tier} sponsor ${i + 1}`} loading="lazy" className="max-h-full min-h-0 max-w-full object-contain" />
                      </Tag>
                    </Reveal>
                  </li>
                )
              })}
            </ul>
          </div>
        </section>
      ))}
      <div className="py-16 text-center"><Button to="/contact">Become a sponsor</Button></div>
    </>
  )
}
