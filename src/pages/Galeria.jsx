import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { Helmet } from 'react-helmet-async'

// De momento usa fotos de relleno; para tus fotos reales, crea
// src/assets/galeria/ con tus imágenes y sustituye este array por:
// const imagenes = import.meta.glob('../assets/galeria/*.{jpg,jpeg,png}', { eager: true })
// const fotos = Object.values(imagenes).map((mod, i) => ({ id: i + 1, src: mod.default }))
const fotos = Array.from({ length: 9 }, (_, i) => ({
  id: i + 1,
  src: `https://picsum.photos/seed/galeria-${i + 1}/600/600`,
}))

function Galeria() {
  const [abierta, setAbierta] = useState(null)

  function anterior() {
    setAbierta((i) => (i === 0 ? fotos.length - 1 : i - 1))
  }

  function siguiente() {
    setAbierta((i) => (i === fotos.length - 1 ? 0 : i + 1))
  }

  return (
    <div className="bg-black text-white min-h-screen">
      <Helmet>
        <title>Galería — Nombre del Artista</title>
        <meta
          name="description"
          content="Texto de relleno: fotos de conciertos, ensayos y clases."
        />
      </Helmet>

      <section className="px-10 py-20">
        <h1 className="text-5xl font-bold">Galería</h1>
        <p className="mt-3 text-white/60">
          Fotos de conciertos, ensayos y clases.
        </p>
      </section>

      <section className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-5 lg:grid-cols-6 gap-px bg-white/10">
        {fotos.map((foto, i) => (
          <motion.div
            key={foto.id}
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.4, delay: (i % 3) * 0.1 }}
            onClick={() => setAbierta(i)}
            className="relative group overflow-hidden aspect-square bg-black cursor-pointer"
          >
            <img
              src={foto.src}
              alt={`Foto ${foto.id}`}
              className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-500"
            />
          </motion.div>
        ))}
      </section>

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
              src={fotos[abierta].src}
              alt={`Foto ${fotos[abierta].id}`}
              className="max-w-full max-h-[85vh] object-contain"
            />
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}

export default Galeria
