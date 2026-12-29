import { useRef, useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import { motion } from 'motion/react'
import { Check, GraduationCap, House, ShoppingBasket, Smile, Ticket, Utensils } from 'lucide-react'
import { membershipIntro, membershipOutro, perks, plans } from '../data/site.js'
import PageHero from '../components/PageHero.jsx'
import { Button, Heading, Reveal } from '../components/ui.jsx'
import { FormStatus, Honeypot, useSubmit } from '../components/form.jsx'

const icons = [Ticket, Smile, GraduationCap, House, Utensils, ShoppingBasket]
const bento = ['lg:col-span-4 bg-plum text-white', 'lg:col-span-2 bg-white', 'lg:col-span-2 bg-tangedu', 'lg:col-span-4 bg-white', 'lg:col-span-3 bg-lilac', 'lg:col-span-3 bg-blue text-white']

export function Benefits() {
  return (
    <>
      <PageHero title="Member Benefits" lede="Why become a member?" image="/img/1.jpg" />
      <section className="py-20 sm:py-28">
        <div className="wrap grid gap-12 lg:grid-cols-[1fr_1.2fr]">
          <Heading eyebrow="Membership" title="A membership that pays for itself" />
          <Reveal className="space-y-5 text-lg leading-8 text-soft">{membershipIntro.map((p) => <p key={p}>{p}</p>)}</Reveal>
        </div>
        <div className="wrap mt-16 grid gap-5 md:grid-cols-2 lg:grid-cols-6">
          {perks.map((g, i) => {
            const Icon = icons[i]
            return (
              <Reveal key={g.title} delay={(i % 2) * 0.1} className={`group rounded-[2rem] p-7 shadow-lg shadow-night/5 sm:p-9 ${bento[i]}`}>
                <Icon size={36} strokeWidth={1.5} className="transition duration-500 group-hover:-rotate-12 group-hover:scale-125" />
                <h3 className="mt-5 text-2xl font-bold">{g.title}</h3>
                {g.note && <p className="mt-2 text-sm italic opacity-70">{g.note}</p>}
                <ul className="mt-4 space-y-3">
                  {g.items.map((t) => <li key={t} className="flex gap-3 leading-6"><Check size={18} className="mt-0.5 shrink-0" />{t}</li>)}
                </ul>
              </Reveal>
            )
          })}
        </div>
        <Reveal className="wrap mt-16">
          <div className="rounded-[2.5rem] bg-night p-8 text-center text-white sm:p-14">
            <p className="mx-auto max-w-3xl font-display text-2xl font-bold leading-snug sm:text-3xl">{membershipOutro}</p>
            <div className="mt-8"><Button to="/become-a-member" tone="yellow">Take a CTA membership</Button></div>
          </div>
        </Reveal>
      </section>
    </>
  )
}

const steps = ['Membership', 'Your details', 'Payment']
const Field = ({ label, name, type = 'text', required, wide, autoComplete }) => (
  <label className={`block text-sm font-semibold ${wide ? 'sm:col-span-2' : ''}`}>
    {label}{required && <span className="text-rani"> *</span>}
    <input name={name} type={type} required={required} autoComplete={autoComplete} className="field mt-1.5 font-normal" />
  </label>
)

export function Join() {
  const [params] = useSearchParams()
  const [step, setStep] = useState(0)
  const [plan, setPlan] = useState(params.get('plan') || plans[0].name)
  const [status, send] = useSubmit('Membership application')
  const done = status === 'sent' || status === 'email'
  const top = useRef(null)
  const chosen = plans.find((p) => p.name === plan) || plans[0]

  // All steps stay mounted so nothing typed is lost; a disabled fieldset is skipped by validation.
  const submit = (e) => {
    e.preventDefault()
    if (step < 2) setStep(step + 1)
    else {
      const form = e.currentTarget
      form.querySelectorAll('fieldset').forEach((f) => { f.disabled = false })
      send(form)
      form.querySelectorAll('fieldset').forEach((f, n) => { f.disabled = n !== 2 })
    }
    top.current.scrollIntoView({ behavior: 'smooth' })
  }
  const panel = (n) => ({ disabled: step !== n, className: step === n ? '' : 'hidden' })

  return (
    <>
      <PageHero title="Become a Member" crumb="Membership Form" lede="Three short steps to join the CTA family." image="/img/background.jpg" />
      <section ref={top} className="scroll-mt-20 py-16 sm:py-24">
        <div className="wrap !max-w-4xl">
          {done ? (
            <motion.div initial={{ scale: 0.9, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} className="rounded-[2rem] bg-white p-10 text-center shadow-xl">
              <h2 className="text-3xl font-bold text-plum">{status === 'email' ? 'One more step' : 'Thank you!'}</h2>
              <div className="mt-4"><FormStatus status={status} /></div>
              <p className="mt-3 text-soft">No payment is taken on this website.</p>
            </motion.div>
          ) : (
            <>
              <ol className="mb-10 grid grid-cols-3 gap-2 sm:gap-4">
                {steps.map((s, i) => (
                  <li key={s} aria-current={i === step ? 'step' : undefined} className={`text-sm font-semibold ${i <= step ? 'text-plum' : 'text-soft'}`}>
                    <span className="mb-2 block h-2 overflow-hidden rounded-full bg-lilac"><motion.span className="block h-full bg-rani" initial={false} animate={{ width: i <= step ? '100%' : '0%' }} /></span>
                    {i + 1}. {s}
                  </li>
                ))}
              </ol>
              <form onSubmit={submit} className="rounded-[2rem] bg-white p-6 shadow-xl shadow-night/10 sm:p-10">
                <fieldset {...panel(0)}>
                  <legend className="mb-5 font-display text-2xl font-bold text-plum">Select member type</legend>
                  <div className="grid gap-3 sm:grid-cols-2">
                    {plans.map((p) => (
                      <label key={p.name} className="flex cursor-pointer items-center justify-between gap-3 rounded-2xl border-2 border-lilac p-4 transition has-checked:border-plum has-checked:bg-plum has-checked:text-white has-focus-visible:ring-2 has-focus-visible:ring-blue">
                        <input type="radio" name="plan" value={p.name} checked={plan === p.name} onChange={() => setPlan(p.name)} className="sr-only" />
                        <span className="font-semibold">{p.name}</span>
                        <span className="font-display text-2xl font-extrabold">${p.price}</span>
                      </label>
                    ))}
                  </div>
                </fieldset>

                <fieldset {...panel(1)}>
                  <legend className="mb-5 font-display text-2xl font-bold text-plum">Your details</legend>
                  <div className="grid gap-4 sm:grid-cols-2">
                    <Field label="First name" name="firstname" required autoComplete="given-name" />
                    <Field label="Middle name" name="middlename" autoComplete="additional-name" />
                    <Field label="Last name" name="lastname" required autoComplete="family-name" />
                    <Field label="Email" name="email" type="email" required autoComplete="email" />
                    <Field label="Mobile" name="mobile" type="tel" required autoComplete="tel" />
                    <Field label="Spouse name" name="spousename" />
                    <Field label="Spouse mobile" name="spousemobile" type="tel" wide />
                    <Field label="Address 1" name="address1" required wide autoComplete="address-line1" />
                    <Field label="Address 2" name="address2" wide autoComplete="address-line2" />
                    <Field label="City" name="city" required autoComplete="address-level2" />
                    <Field label="State" name="state" required autoComplete="address-level1" />
                    <Field label="Zip" name="zip" required autoComplete="postal-code" />
                  </div>
                </fieldset>

                <fieldset {...panel(2)}>
                  <legend className="mb-5 font-display text-2xl font-bold text-plum">Payment mode</legend>
                  <div className="mb-5 flex justify-between gap-4 rounded-2xl bg-mist p-5"><span>{chosen.name}</span><strong>${chosen.price}</strong></div>
                  <div className="flex flex-wrap gap-3">
                    {[['PayPal', '/img/paypal.png'], ['Cash App', '/img/Capture_cashapp.JPG'], ['QuickPay', '/img/quickpay.png']].map(([n, src], i) => (
                      <label key={n} className="flex h-16 cursor-pointer items-center rounded-2xl border-2 border-lilac px-6 has-checked:border-rani has-focus-visible:ring-2 has-focus-visible:ring-blue">
                        <input type="radio" name="payment" value={n} defaultChecked={i === 0} className="sr-only" />
                        <img src={src} alt={n} className="h-8 object-contain" />
                      </label>
                    ))}
                  </div>
                  <p className="mt-3 text-sm text-soft">PayPal charges will be added (2.9% + $0.30 transaction fee).</p>
                  <label className="mt-5 flex items-center gap-2 text-sm"><input type="checkbox" name="subscribe" defaultChecked className="size-4 accent-rani" />Subscribe for latest updates and events.</label>
                </fieldset>

                <Honeypot />
                {status === 'error' && <div className="mt-5"><FormStatus status={status} /></div>}
                <div className="mt-8 flex justify-between gap-3">
                  {step > 0 ? <Button type="button" tone="outline" icon={null} onClick={() => setStep(step - 1)}>Back</Button> : <span />}
                  <Button type="submit" disabled={status === 'sending'}>{status === 'sending' ? 'Sending…' : step < 2 ? 'Continue' : 'Submit'}</Button>
                </div>
              </form>
            </>
          )}
        </div>
      </section>
    </>
  )
}
