import { useState } from 'react'
import { borrarConsent } from '../utils/cookieConsent.js'

function PoliticaCookies() {
  const [aviso, setAviso] = useState(false)

  function cambiarPreferencias() {
    borrarConsent()
    setAviso(true)
  }

  return (
    <div className="bg-black text-white min-h-screen">
      <section className="px-10 py-20">
        <h1 className="text-5xl font-bold">Política de Cookies</h1>
        <p className="mt-3 text-white/60 max-w-2xl">
          Información sobre qué son las cookies, cuáles utilizamos en esta
          web y para qué sirven.
        </p>
      </section>

      <section className="max-w-3xl mx-auto px-8 pb-24 flex flex-col gap-10 text-white/80 leading-relaxed text-justify">
        <div>
          <h2 className="text-2xl font-bold mb-3 text-white">
            ¿Qué es una cookie?
          </h2>
          <p>
            Una cookie es un pequeño archivo que se almacena en tu navegador
            cuando visitas una web. Sirve para recordar información sobre tu
            visita, como tus preferencias o, en el caso de las cookies
            analíticas, cómo navegas por el sitio.
          </p>
        </div>

        <div>
          <h2 className="text-2xl font-bold mb-3 text-white">
            Cookies que utilizamos
          </h2>
          <ul className="flex flex-col gap-4">
            <li>
              <strong className="text-white">Necesarias / técnicas:</strong>{' '}
              Son imprescindibles para que la web funcione correctamente
              (por ejemplo, recordar tu decisión sobre cookies para no
              volver a preguntarte en cada visita). No requieren tu
              consentimiento, pero te informamos igualmente de que existen.
              Duración: hasta 12 meses.
            </li>
            <li>
              <strong className="text-white">Analíticas:</strong> Nos ayudan
              a entender cómo se usa la web (páginas más visitadas, tiempo
              de visita, etc.) para poder mejorarla. Solo se instalan si las
              aceptas expresamente. Duración: hasta 24 meses.
            </li>
          </ul>
        </div>

        <div>
          <h2 className="text-2xl font-bold mb-3 text-white">
            ¿Cómo puedo cambiar mi decisión?
          </h2>
          <p className="mb-4">
            Puedes cambiar tus preferencias de cookies en cualquier momento
            desde este botón, que te volverá a mostrar el banner de
            consentimiento:
          </p>
          <button
            onClick={cambiarPreferencias}
            className="inline-block px-7 py-3 border border-white text-sm tracking-widest uppercase hover:bg-white hover:text-black transition-colors"
          >
            Cambiar mis preferencias
          </button>
          {aviso && (
            <p className="mt-4 text-sm text-white/60">
              Preferencias reiniciadas. Recarga la página o navega a otra
              sección para ver de nuevo el banner de cookies.
            </p>
          )}
        </div>

        <div>
          <h2 className="text-2xl font-bold mb-3 text-white">
            ¿Cómo puedo eliminar las cookies de mi navegador?
          </h2>
          <p>
            Además de gestionar tu preferencia aquí, puedes eliminar o
            bloquear las cookies en cualquier momento desde la configuración
            de tu propio navegador (Chrome, Firefox, Safari, Edge...), en su
            apartado de privacidad o historial de navegación.
          </p>
        </div>
      </section>
    </div>
  )
}

export default PoliticaCookies
