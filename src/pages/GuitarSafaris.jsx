import { motion } from 'framer-motion'
import { Helmet } from 'react-helmet-async'
import { FaYoutube } from 'react-icons/fa6'
import Carousel from '../components/Carousel.jsx'

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  show: { opacity: 1, y: 0, transition: { duration: 0.7 } },
}

const fotosCarrusel = Array.from(
  { length: 8 },
  (_, i) => `https://picsum.photos/seed/proyecto-${i + 1}/500/500`
)

function GuitarSafaris() {
  return (
    <div className="bg-black text-white min-h-screen">
      <Helmet>
        <title>Nombre del Proyecto — Nombre del Artista</title>
        <meta
          name="description"
          content="Texto de relleno: descripción del proyecto/serie de viajes de investigación musical del artista."
        />
      </Helmet>

      <section className="relative h-[50vh] flex items-end">
        <img
          src="https://picsum.photos/seed/proyecto-hero/1600/700"
          alt="Nombre del Proyecto"
          className="absolute inset-0 w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black via-black/50 to-transparent" />
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="relative px-10 pb-12"
        >
          <h1 className="text-5xl font-bold">Nombre del Proyecto</h1>
          <p className="mt-3 text-white/60 max-w-xl">
            Texto de relleno: una línea describiendo el proyecto o serie.
          </p>
        </motion.div>
      </section>

      <motion.div
        variants={fadeUp}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, amount: 0.3 }}
        className="pt-16"
      >
        <Carousel images={fotosCarrusel} />
      </motion.div>

      <motion.section
        variants={fadeUp}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, amount: 0.3 }}
        className="max-w-5xl mx-auto px-8 pt-12 flex flex-col gap-6 text-lg text-white/80 leading-relaxed text-justify"
      >
        <p>
          Texto de relleno: primer párrafo describiendo el proyecto o serie
          de viajes/investigación, su propósito y qué lo hace especial.
        </p>
        <p>
          Texto de relleno: segundo párrafo con más detalles sobre el
          proceso, las fuentes consultadas o las experiencias vividas.
        </p>
      </motion.section>

      <motion.section
        variants={fadeUp}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, amount: 0.3 }}
        className="max-w-5xl mx-auto px-8 py-20"
      >
        <h2 className="text-2xl font-bold mb-4">Detalles del proyecto</h2>
        <p className="text-white/80 leading-relaxed text-justify">
          Texto de relleno: aquí puedes detallar fechas, lugares o etapas del
          proyecto, a modo de cronología o listado.
        </p>
      </motion.section>

      <motion.section
        variants={fadeUp}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, amount: 0.3 }}
        className="max-w-5xl mx-auto px-8 pb-24"
      >
        <h2 className="text-2xl font-bold mb-4">
          Mira la serie en YouTube
        </h2>
        <p className="text-white/80 leading-relaxed text-justify mb-8">
          Texto de relleno: descripción de la serie documental o contenido
          audiovisual relacionado con el proyecto.
        </p>
        <div className="flex flex-wrap gap-4">
          <a
            href="https://www.youtube.com/"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-7 py-3 border border-white text-sm tracking-widest uppercase hover:bg-white hover:text-black transition-colors"
          >
            <FaYoutube className="text-lg" />
            Capítulo 1
          </a>
          <a
            href="https://www.youtube.com/"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-7 py-3 border border-white text-sm tracking-widest uppercase hover:bg-white hover:text-black transition-colors"
          >
            <FaYoutube className="text-lg" />
            Capítulo 2
          </a>
        </div>
      </motion.section>
    </div>
  )
}

export default GuitarSafaris
