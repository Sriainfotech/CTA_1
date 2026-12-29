import { useState } from 'react'
import { contact } from '../data/site.js'
import { submitForm } from '../lib/submit.js'

export function useSubmit(subject) {
  const [status, setStatus] = useState('idle')
  const send = async (form) => {
    setStatus('sending')
    try {
      setStatus(await submitForm(subject, form))
    } catch {
      setStatus('error')
    }
  }
  return [status, send]
}

/* Hidden field that people never see and spam bots tend to fill */
export const Honeypot = () => (
  <input type="text" name="company" tabIndex={-1} autoComplete="off" aria-hidden="true" className="hidden" />
)

export function FormStatus({ status }) {
  const text = {
    sent: 'Thank you! Your message has been sent.',
    email: `Your email app should open with the details filled in. Press send to finish. If nothing opens, email us at ${contact.email}.`,
    error: `Sorry, that could not be sent. Please try again or email ${contact.email}.`,
  }[status]
  return (
    <div role="status">
      {text && <p className={`rounded-xl p-4 text-sm font-medium text-text ${status === 'error' ? 'bg-rani/10' : 'bg-mist'}`}>{text}</p>}
    </div>
  )
}
