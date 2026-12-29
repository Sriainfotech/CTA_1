import { useEffect, useRef } from 'react'
import { motion } from 'motion/react'
import { X } from 'lucide-react'
import { Button } from './ui.jsx'
import { FormStatus, Honeypot, useSubmit } from './form.jsx'

export default function SubscribeModal({ onClose }) {
  const ref = useRef(null)
  const [status, send] = useSubmit('Subscribe for updates')
  useEffect(() => { ref.current.showModal() }, [])
  return (
    <dialog ref={ref} onClose={onClose} onClick={(e) => e.target === ref.current && ref.current.close()} aria-labelledby="sub-title"
      className="m-auto w-[min(92vw,28rem)] bg-transparent backdrop:bg-night/70 backdrop:backdrop-blur-sm">
      <motion.div initial={{ y: 40, opacity: 0 }} animate={{ y: 0, opacity: 1 }} className="overflow-hidden rounded-3xl bg-white">
        <div className="tiers" />
        <div className="relative p-7 sm:p-9">
          <button onClick={() => ref.current.close()} aria-label="Close" className="absolute right-4 top-4 rounded-full p-2 text-soft hover:bg-mist"><X size={18} /></button>
          <h2 id="sub-title" className="text-3xl font-bold text-plum">Stay in the loop</h2>
          <p className="mt-2 text-soft">Subscribe for latest updates and events.</p>
          <form className="mt-6 space-y-4" onSubmit={(e) => { e.preventDefault(); send(e.currentTarget) }}>
            <label className="block text-sm font-semibold">Email address<input name="email" type="email" required autoComplete="email" className="field mt-1.5" /></label>
            <Honeypot />
            <Button type="submit" className="w-full" disabled={status === 'sending'}>{status === 'sending' ? 'Sending…' : 'Subscribe'}</Button>
            <FormStatus status={status} />
          </form>
        </div>
      </motion.div>
    </dialog>
  )
}
