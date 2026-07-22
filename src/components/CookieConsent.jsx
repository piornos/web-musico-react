import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { getConsent, saveConsent } from '../utils/cookieConsent.js'

function CookieConsent() {
  const [visible, setVisible] = useState(false)
  const [configurando, setConfigurando] = useState(false)
  const [analiticaActiva, setAnaliticaActiva] = useState(false)

  useEffect(() => {
    setVisible(getConsent() === null)
  }, [])

  function aceptarTodo() {
    saveConsent(true)
    setVisible(false)
  }

  function rechazar() {
    saveConsent(false)
    setVisible(false)
  }

  function guardarPreferencias() {
    saveConsent(analiticaActiva)
    setVisible(false)
  }

  if (!visible) return null

  return (
    <div className="fixed bottom-0 inset-x-0 z-50 bg-black border-t border-white/20 px-6 py-6 text-white">
      <div className="max-w-4xl mx-auto">
        <p className="text-sm text-white/80 leading-relaxed mb-4">
          Utilizamos cookies propias y de terceros para analizar el uso de la
          web. Puedes aceptarlas, rechazarlas o configurar tus preferencias.
          Más información en nuestra{' '}
          <Link to="/politica-cookies" className="underline hover:text-white">
            Política de Cookies
          </Link>
          .
        </p>

        {configurando && (
          <div className="mb-5 flex flex-col gap-2 text-sm text-white/80">
            <label className="flex items-center gap-2 opacity-60">
              <input type="checkbox" checked disabled />
              Necesarias (siempre activas, no se pueden desactivar)
            </label>
            <label className="flex items-center gap-2">
              <input
                type="checkbox"
                checked={analiticaActiva}
                onChange={(e) => setAnaliticaActiva(e.target.checked)}
              />
              Analítica (nos ayuda a saber cómo se usa la web)
            </label>
          </div>
        )}

        <div className="flex flex-wrap gap-3">
          <button
            onClick={rechazar}
            className="px-6 py-2 border border-white text-sm tracking-widest uppercase hover:bg-white hover:text-black transition-colors"
          >
            Rechazar
          </button>
          <button
            onClick={aceptarTodo}
            className="px-6 py-2 border border-white text-sm tracking-widest uppercase hover:bg-white hover:text-black transition-colors"
          >
            Aceptar todo
          </button>
          {!configurando ? (
            <button
              onClick={() => setConfigurando(true)}
              className="px-6 py-2 border border-white/40 text-sm tracking-widest uppercase text-white/70 hover:text-white hover:border-white transition-colors"
            >
              Configurar
            </button>
          ) : (
            <button
              onClick={guardarPreferencias}
              className="px-6 py-2 border border-white/40 text-sm tracking-widest uppercase text-white/70 hover:text-white hover:border-white transition-colors"
            >
              Guardar preferencias
            </button>
          )}
        </div>
      </div>
    </div>
  )
}

export default CookieConsent
