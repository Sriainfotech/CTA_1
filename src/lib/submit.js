import { contact } from '../data/site.js'

const endpoint = import.meta.env.VITE_FORM_ENDPOINT

/*
 * Sends a form. With VITE_FORM_ENDPOINT set, the data is POSTed there as JSON.
 * Without it, the visitor's email app opens with everything filled in.
 * Returns 'sent' or 'email'; throws if the request fails.
 */
export async function submitForm(subject, form) {
  const data = Object.fromEntries(new FormData(form))
  if (data.company) return 'sent' // honeypot: only bots fill this hidden field
  delete data.company

  if (endpoint) {
    const res = await fetch(endpoint, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
      body: JSON.stringify({ subject, ...data }),
      signal: AbortSignal.timeout(15000),
    })
    if (!res.ok) throw new Error(`Form request failed: ${res.status}`)
    return 'sent'
  }

  const body = Object.entries(data).filter(([, v]) => v).map(([k, v]) => `${k}: ${v}`).join('\n')
  window.location.href = `mailto:${contact.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`
  return 'email'
}
