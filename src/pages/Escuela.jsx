import { motion } from 'framer-motion'
import { Helmet } from 'react-helmet-async'
import CalendarioReservas from '../components/CalendarioReservas.jsx'

const escuelaImg = 'https://picsum.photos/seed/escuela/1600/700'

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  show: { opacity: 1, y: 0, transition: { duration: 0.7 } },
}

const secciones = [
  {
    titulo: 'Programas de Estudio',
    intro:
      'Texto de relleno: describe aquí los programas o niveles que ofrece tu escuela.',
    items: [
      {
        fuerte: 'Punto uno:',
        texto: 'Texto de relleno describiendo el primer punto del programa.',
      },
      {
        fuerte: 'Punto dos:',
        texto: 'Texto de relleno describiendo el segundo punto del programa.',
      },
      {
        fuerte: 'Punto tres:',
        texto: 'Texto de relleno describiendo el tercer punto del programa.',
      },
    ],
  },
  {
    titulo: 'Masterclasses y Clínicas',
    intro:
      'Texto de relleno: describe aquí las masterclasses o eventos puntuales que ofreces.',
    items: [
      { texto: 'Texto de relleno sobre el primer tipo de sesión.' },
      { texto: 'Texto de relleno sobre el segundo tipo de sesión.' },
      { texto: 'Texto de relleno sobre el tercer tipo de sesión.' },
    ],
  },
  {
    titulo: 'Otros Servicios',
    intro: 'Texto de relleno: cualquier otro servicio adicional que ofrezcas.',
    items: [
      {
        fuerte: 'Detalle:',
        texto: 'Texto de relleno describiendo ese servicio adicional.',
      },
    ],
  },
]

function SeccionTexto({ seccion }) {
  return (
    <motion.div
      variants={fadeUp}
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, amount: 0.3 }}
    >
      <h2 className="text-2xl font-bold mb-4">{seccion.titulo}</h2>
      <p className="text-white/80 leading-relaxed text-justify mb-6">
        {seccion.intro}
      </p>
      <ul className="flex flex-col gap-4">
        {seccion.items.map((item, j) => (
          <li key={j} className="flex gap-3 text-white/80 leading-relaxed">
            <span className="text-white/40 mt-1">•</span>
            <span>
              {item.fuerte && (
                <strong className="text-white">{item.fuerte} </strong>
              )}
              {item.texto}
            </span>
          </li>
        ))}
      </ul>
    </motion.div>
  )
}

function Escuela() {
  return (
    <div className="bg-black text-white min-h-screen">
      <Helmet>
        <title>Nombre de tu Escuela — Clases con Nombre del Artista</title>
        <meta
          name="description"
          content="Texto de relleno: clases y masterclasses en Nombre de tu Escuela. Reserva tu clase online."
        />
      </Helmet>

      <section className="relative h-[50vh] flex items-end">
        <img
          src={escuelaImg}
          alt="Nombre de tu Escuela"
          className="absolute inset-0 w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black via-black/50 to-transparent" />
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="relative px-10 pb-12"
        >
          <h1 className="text-5xl font-bold">Nombre de tu Escuela</h1>
          <p className="mt-3 text-white/60 max-w-xl">
            Clases personalizadas, online y presenciales, para cualquier
            nivel.
          </p>
        </motion.div>
      </section>

      <motion.section
        variants={fadeUp}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, amount: 0.3 }}
        className="max-w-5xl mx-auto px-8 pt-20 text-lg text-white/80 leading-relaxed text-justify"
      >
        Bienvenido a <strong className="text-white">Nombre de tu Escuela</strong>,
        un espacio único fundado por Nombre del Artista y diseñado para los
        apasionados de la música. Texto de relleno: describe aquí la
        filosofía de tu escuela y qué la hace diferente.
      </motion.section>

      <div className="max-w-5xl mx-auto px-8 py-20 flex flex-col gap-20">
        {secciones.map((seccion) => (
          <SeccionTexto key={seccion.titulo} seccion={seccion} />
        ))}
      </div>

      <section className="text-center pb-12 px-6">
        <a
          href="/contacto"
          className="inline-block px-7 py-3 border border-white text-sm tracking-widest uppercase hover:bg-white hover:text-black transition-colors"
        >
          Contactar
        </a>
      </section>

      <CalendarioReservas />
    </div>
  )
}

export default Escuela
