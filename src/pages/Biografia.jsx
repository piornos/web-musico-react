import { motion } from 'framer-motion'
import { Helmet } from 'react-helmet-async'
import { FaSpotify } from 'react-icons/fa6'

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  show: { opacity: 1, y: 0, transition: { duration: 0.7 } },
}

const datosEstructurados = {
  '@context': 'https://schema.org',
  '@type': 'Person',
  name: 'Nombre del Artista',
  url: 'https://tudominio.com',
  jobTitle: 'Músico y profesor',
  description: 'Texto de relleno: descripción breve del artista y su estilo musical.',
  sameAs: [
    'https://www.instagram.com/tuusuario/',
    'https://www.youtube.com/@tuusuario',
    'https://open.spotify.com/artist/tuid',
  ],
}

function Biografia() {
  return (
    <div className="bg-black text-white">
      <Helmet>
        <title>Nombre del Artista — Músico y profesor</title>
        <meta
          name="description"
          content="Texto de relleno: biografía del artista, su estilo musical y su trayectoria."
        />
        <script type="application/ld+json">
          {JSON.stringify(datosEstructurados)}
        </script>
      </Helmet>

      <section className="relative h-[90vh] flex items-end">
        <img
          src="https://picsum.photos/seed/hero-artista/1600/1200"
          alt="Nombre del Artista"
          className="absolute inset-0 w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black via-black/40 to-transparent" />
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="relative px-10 pb-16 max-w-3xl"
        >
          <h1 className="text-6xl md:text-7xl font-bold tracking-tight">
            Nombre del Artista
          </h1>
          <p className="mt-4 text-white/60 text-sm tracking-[0.3em] uppercase">
            Guitarrista · Compositor · Profesor de música
          </p>
          <a
            href="/contacto"
            className="inline-block mt-8 px-7 py-3 border border-white text-sm tracking-widest uppercase hover:bg-white hover:text-black transition-colors"
          >
            Contactar
          </a>
        </motion.div>
      </section>

      <div className="max-w-5xl mx-auto px-8 pt-28">
        <h2 className="text-xs tracking-[0.3em] uppercase text-white/50 mb-10">
          Sobre mí
        </h2>

        <motion.div
          variants={fadeUp}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.1 }}
          className="grid md:grid-cols-2 gap-12 items-center mb-20"
        >
          <img
            src="https://picsum.photos/seed/bio-artista-1/700/850"
            alt="Nombre del Artista"
            className="w-full object-cover"
          />
          <div>
            <p className="text-white/80 leading-relaxed mb-6 text-lg text-justify">
              Texto de relleno: aquí va el primer párrafo de la biografía del
              artista, contando sus orígenes, su formación musical y qué le
              llevó a dedicarse a la música profesionalmente.
            </p>
            <p className="text-white/80 leading-relaxed text-lg text-justify">
              Texto de relleno: segundo párrafo, hablando de su discografía,
              sus álbumes más destacados y colaboraciones con otros artistas
              de la escena.
            </p>
          </div>
        </motion.div>

        <motion.div
          variants={fadeUp}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.1 }}
          className="grid md:grid-cols-2 gap-12 items-center pb-28"
        >
          <div>
            <p className="text-white/80 leading-relaxed mb-6 text-lg text-justify">
              Texto de relleno: tercer párrafo, sobre su faceta docente, la
              escuela que dirige y su experiencia enseñando a nuevas
              generaciones de músicos.
            </p>
            <p className="text-white/80 leading-relaxed text-lg text-justify">
              Texto de relleno: último párrafo, sobre proyectos actuales,
              investigación musical o cualquier otro aspecto relevante de su
              carrera.
            </p>
            <a
              href="https://open.spotify.com/artist/tuid"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 mt-8 px-7 py-3 border border-white text-sm tracking-widest uppercase hover:bg-white hover:text-black transition-colors"
            >
              <FaSpotify className="text-lg" />
              Escúchame
            </a>
          </div>
          <img
            src="https://picsum.photos/seed/bio-artista-2/700/850"
            alt="Nombre del Artista"
            className="w-full object-cover"
          />
        </motion.div>
      </div>
    </div>
  )
}

export default Biografia
