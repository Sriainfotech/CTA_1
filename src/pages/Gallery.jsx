import { useEffect, useRef, useState } from 'react'
import { ChevronLeft, ChevronRight, X } from 'lucide-react'
import { motion } from 'motion/react'
import { albums, gallery } from '../data/site.js'
import PageHero from '../components/PageHero.jsx'
import { Button, ease } from '../components/ui.jsx'

export default function Gallery() {
  const [i, setI] = useState(null)
  const dialog = useRef(null)
  const step = (d) => setI((v) => (v + d + gallery.length) % gallery.length)
  useEffect(() => { if (i !== null && !dialog.current.open) dialog.current.showModal() }, [i])
  const arrow = 'absolute top-1/2 z-10 grid size-12 -translate-y-1/2 place-items-center rounded-full bg-white text-plum'

  return (
    <>
      <PageHero title="Gallery" lede="Moments from CTA events." image="/img/background.jpg" />
      <section className="py-16 sm:py-24">
        <div className="wrap gap-5 sm:columns-2 lg:columns-3">
          {gallery.map((src, n) => (
            <motion.button key={src} onClick={() => setI(n)} aria-label={`Open photo ${n + 1}`} className="group mb-5 block w-full break-inside-avoid overflow-hidden rounded-3xl bg-lilac"
              initial={{ opacity: 0, y: 50 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.8, delay: (n % 3) * 0.1, ease }}>
              <img src={src} alt="" loading="lazy" className="min-h-40 w-full object-cover transition duration-700 group-hover:scale-110 group-hover:saturate-150" />
            </motion.button>
          ))}
        </div>
        <div className="wrap mt-10 text-center">
          <p className="mb-5 text-soft">Full photo albums from all CTA events are hosted on SmugMug.</p>
          <Button href={albums}>View full albums</Button>
        </div>
      </section>

      {i !== null && (
        <dialog ref={dialog} aria-label="Photo viewer" onClose={() => setI(null)}
          onKeyDown={(e) => { if (e.key === 'ArrowRight') step(1); if (e.key === 'ArrowLeft') step(-1) }}
          className="m-0 h-dvh max-h-none w-screen max-w-none bg-night/95 p-0">
          <div className="grid h-full place-items-center p-4" onClick={(e) => e.target === e.currentTarget && dialog.current.close()}>
            <motion.img key={i} src={gallery[i]} alt={`CTA photo ${i + 1} of ${gallery.length}`} initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} className="max-h-[85dvh] max-w-full rounded-2xl object-contain" />
          </div>
          <button onClick={() => dialog.current.close()} aria-label="Close" className="absolute right-4 top-4 grid size-12 place-items-center rounded-full bg-white text-plum"><X /></button>
          <button onClick={() => step(-1)} aria-label="Previous photo" className={`${arrow} left-3`}><ChevronLeft /></button>
          <button onClick={() => step(1)} aria-label="Next photo" className={`${arrow} right-3`}><ChevronRight /></button>
        </dialog>
      )}
    </>
  )
}
