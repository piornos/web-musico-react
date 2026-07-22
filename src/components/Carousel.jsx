import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'

function Carousel({ images }) {
  const [abierta, setAbierta] = useState(null)
  const items = [...images, ...images]

  function anterior() {
    setAbierta((i) => (i === 0 ? images.length - 1 : i - 1))
  }

  function siguiente() {
    setAbierta((i) => (i === images.length - 1 ? 0 : i + 1))
  }

  return (
    <div className="w-full overflow-hidden">
      <motion.div
        className="flex gap-4 w-max"
        animate={{ x: ['0%', '-50%'] }}
        transition={{ duration: 45, repeat: Infinity, ease: 'linear' }}
      >
        {items.map((src, i) => (
          <img
            key={i}
            src={src}
            alt={`Foto ${(i % images.length) + 1}`}
            onClick={() => setAbierta(i % images.length)}
            className="w-48 h-32 object-cover flex-shrink-0 cursor-pointer"
          />
        ))}
      </motion.div>

      <AnimatePresence>
        {abierta !== null && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setAbierta(null)}
            className="fixed inset-0 z-50 bg-black/90 flex items-center justify-center px-6"
          >
            <button
              onClick={() => setAbierta(null)}
              aria-label="Cerrar"
              className="absolute top-6 right-6 text-3xl text-white/70 hover:text-white transition-colors"
            >
              ×
            </button>

            <button
              onClick={(e) => {
                e.stopPropagation()
                anterior()
              }}
              aria-label="Foto anterior"
              className="absolute left-4 md:left-8 top-1/2 -translate-y-1/2 w-10 h-10 flex items-center justify-center border border-white/40 hover:bg-white hover:text-black transition-colors"
            >
              ‹
            </button>
            <button
              onClick={(e) => {
                e.stopPropagation()
                siguiente()
              }}
              aria-label="Foto siguiente"
              className="absolute right-4 md:right-8 top-1/2 -translate-y-1/2 w-10 h-10 flex items-center justify-center border border-white/40 hover:bg-white hover:text-black transition-colors"
            >
              ›
            </button>

            <motion.img
              key={abierta}
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.3 }}
              onClick={(e) => e.stopPropagation()}
              src={images[abierta]}
              alt={`Foto ${abierta + 1}`}
              className="max-w-full max-h-[85vh] object-contain"
            />
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}

export default Carousel
