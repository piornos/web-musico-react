import { useState } from 'react'
import { motion } from 'framer-motion'
import { Helmet } from 'react-helmet-async'
import {
  FaInstagram,
  FaYoutube,
  FaFacebook,
  FaSpotify,
  FaTiktok,
  FaBandcamp,
} from 'react-icons/fa6'

const redes = [
  { nombre: 'Instagram', url: 'https://www.instagram.com/', Icono: FaInstagram },
  { nombre: 'YouTube', url: 'https://www.youtube.com/', Icono: FaYoutube },
  { nombre: 'Facebook', url: 'https://www.facebook.com/', Icono: FaFacebook },
  { nombre: 'Spotify', url: 'https://open.spotify.com/', Icono: FaSpotify },
  { nombre: 'TikTok', url: 'https://www.tiktok.com/', Icono: FaTiktok },
  { nombre: 'Bandcamp', url: 'https://bandcamp.com/', Icono: FaBandcamp },
]

function Contacto() {
  const [estado, setEstado] = useState('inactivo') // inactivo | enviando | ok | error

  async function handleSubmit(e) {
    e.preventDefault()
    setEstado('enviando')

    const datos = new FormData(e.target)

    try {
      const respuesta = await fetch('/contact.php', {
        method: 'POST',
        body: datos,
      })
      const resultado = await respuesta.json()

      if (resultado.ok) {
        setEstado('ok')
        e.target.reset()
      } else {
        setEstado('error')
      }
    } catch {
      setEstado('error')
    }
  }

  return (
    <div className="bg-black text-white min-h-screen">
      <Helmet>
        <title>Contacto — Nombre del Artista</title>
        <meta
          name="description"
          content="Texto de relleno: contacta para reservar una clase, contratar un concierto o cualquier consulta."
        />
      </Helmet>

      <section className="px-10 py-20">
        <h1 className="text-5xl font-bold">Contacto</h1>
        <p className="mt-3 text-white/60">
          ¿Quieres reservar una clase o contratar un concierto? Escríbeme.
        </p>
      </section>

      <section className="max-w-5xl mx-auto px-10 pb-24 grid md:grid-cols-2 gap-16">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="text-xs tracking-[0.3em] uppercase text-white/50 mb-6">
            Información
          </h2>
          <p className="text-white/80 mb-8">info@tudominio.com</p>

          <ul className="flex gap-5 text-2xl">
            {redes.map(({ nombre, url, Icono }) => (
              <li key={nombre}>
                <a
                  href={url}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={nombre}
                  className="text-white/70 hover:text-white transition-colors"
                >
                  <Icono />
                </a>
              </li>
            ))}
          </ul>
          <p className="mt-6 text-xs tracking-widest uppercase text-white/50">
            Sígueme en las redes
          </p>
        </motion.div>

        <motion.form
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.1 }}
          onSubmit={handleSubmit}
          className="flex flex-col gap-6"
        >
          <input
            type="text"
            name="nombre"
            placeholder="Nombre"
            required
            className="bg-transparent border-b border-white/30 py-2 focus:outline-none focus:border-white transition-colors placeholder:text-white/40"
          />
          <input
            type="email"
            name="email"
            placeholder="Email"
            required
            className="bg-transparent border-b border-white/30 py-2 focus:outline-none focus:border-white transition-colors placeholder:text-white/40"
          />
          <textarea
            name="mensaje"
            placeholder="Mensaje"
            required
            rows={4}
            className="bg-transparent border-b border-white/30 py-2 focus:outline-none focus:border-white transition-colors resize-none placeholder:text-white/40"
          />
          <button
            type="submit"
            disabled={estado === 'enviando'}
            className="mt-4 px-7 py-3 border border-white text-sm tracking-widest uppercase hover:bg-white hover:text-black transition-colors self-start disabled:opacity-40 disabled:hover:bg-transparent disabled:hover:text-white"
          >
            {estado === 'enviando' ? 'Enviando…' : 'Enviar'}
          </button>

          {estado === 'ok' && (
            <p className="text-sm text-white/70">
              Mensaje enviado correctamente, ¡gracias!
            </p>
          )}
          {estado === 'error' && (
            <p className="text-sm text-red-400">
              No se pudo enviar el mensaje. Inténtalo de nuevo más tarde.
            </p>
          )}
        </motion.form>
      </section>
    </div>
  )
}

export default Contacto
