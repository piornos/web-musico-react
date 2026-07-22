import { useEffect, useMemo, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { AnimatePresence, motion } from 'framer-motion'
import { FaCircleCheck, FaCircleExclamation } from 'react-icons/fa6'
import { useAuth } from '../context/AuthContext.jsx'
import CalendarioMes from './CalendarioMes.jsx'
import { formatearFecha } from '../utils/fecha.js'

const HORAS_MANANA = ['09:00', '10:00', '11:00', '12:00', '13:00']
const HORAS_TARDE = ['16:00', '17:00', '18:00', '19:00', '20:00']

function FranjaHoras({ titulo, horas, disponibles, seleccionada, onSeleccionar }) {
  return (
    <div className="mb-6">
      <p className="text-xs text-white/50 uppercase tracking-widest mb-2">
        {titulo}
      </p>
      <div className="flex flex-wrap gap-2">
        {horas.map((hora) => {
          const disponible = disponibles.includes(hora)
          const activa = seleccionada === hora

          let colorTexto = 'text-white/80'
          if (activa) colorTexto = 'text-black'
          else if (!disponible) colorTexto = 'text-white/20'

          return (
            <button
              key={hora}
              disabled={!disponible}
              onClick={() => onSeleccionar(hora)}
              className={`px-4 py-2 text-sm border transition-colors ${colorTexto} ${
                !disponible
                  ? 'border-white/10 cursor-not-allowed'
                  : 'border-white/40 hover:border-white'
              } ${activa ? 'bg-white border-white' : ''}`}
            >
              {hora}
            </button>
          )
        })}
      </div>
    </div>
  )
}

function CalendarioReservas() {
  const { usuario, cargando, csrfToken } = useAuth()
  const [horarios, setHorarios] = useState([])
  const [cargandoHorarios, setCargandoHorarios] = useState(true)
  const [fechaSeleccionada, setFechaSeleccionada] = useState(null)
  const [horaSeleccionada, setHoraSeleccionada] = useState(null)
  const [mensaje, setMensaje] = useState('')
  const [tipoMensaje, setTipoMensaje] = useState('exito')
  const mensajeRef = useRef(null)

  useEffect(() => {
    if (usuario) cargarHorarios()
  }, [usuario])

  useEffect(() => {
    if (mensaje) {
      mensajeRef.current?.scrollIntoView({ behavior: 'smooth', block: 'center' })
    }
  }, [mensaje])

  async function cargarHorarios() {
    setCargandoHorarios(true)
    const respuesta = await fetch('/api/horarios/listar.php')
    const datos = await respuesta.json()
    setHorarios(datos.horarios || [])
    setCargandoHorarios(false)
  }

  const diasDestacados = useMemo(
    () => [...new Set(horarios.map((h) => h.fecha))],
    [horarios]
  )

  const horasDelDia = useMemo(() => {
    if (!fechaSeleccionada) return []
    return horarios
      .filter((h) => h.fecha === fechaSeleccionada)
      .map((h) => h.hora.slice(0, 5))
  }, [horarios, fechaSeleccionada])

  function seleccionarFecha(fecha) {
    setFechaSeleccionada(fecha)
    setHoraSeleccionada(null)
    setMensaje('')
  }

  async function reservar() {
    const horario = horarios.find(
      (h) =>
        h.fecha === fechaSeleccionada && h.hora.slice(0, 5) === horaSeleccionada
    )
    if (!horario) return

    setMensaje('')
    const datosForm = new FormData()
    datosForm.append('horario_id', horario.id)
    datosForm.append('csrf_token', csrfToken)
    const respuesta = await fetch('/api/citas/reservar.php', {
      method: 'POST',
      body: datosForm,
    })
    const resultado = await respuesta.json()
    if (resultado.ok) {
      setTipoMensaje('exito')
      setMensaje(
        `¡Cita agendada correctamente! Te esperamos el ${formatearFecha(fechaSeleccionada)} a las ${horaSeleccionada}. Si no puedes asistir, cancélala con al menos 24h de antelación desde tu panel.`
      )
      setFechaSeleccionada(null)
      setHoraSeleccionada(null)
      cargarHorarios()
    } else {
      setTipoMensaje('error')
      setMensaje(resultado.error)
    }
  }

  if (cargando) return null

  if (!usuario) {
    return (
      <div className="max-w-3xl mx-auto px-8 pb-24 text-center">
        <h2 className="text-2xl font-bold mb-3">
          ¿Quieres agendar una clase directamente?
        </h2>
        <p className="text-white/70 mb-6">
          Inicia sesión o crea una cuenta para ver los huecos disponibles y
          reservar tu clase al instante.
        </p>
        <div className="flex justify-center gap-4">
          <Link
            to="/login"
            className="px-6 py-3 border border-white text-sm tracking-widest uppercase hover:bg-white hover:text-black transition-colors"
          >
            Iniciar sesión
          </Link>
          <Link
            to="/registro"
            className="px-6 py-3 border border-white text-sm tracking-widest uppercase hover:bg-white hover:text-black transition-colors"
          >
            Registrarme
          </Link>
        </div>
      </div>
    )
  }

  return (
    <div className="max-w-3xl mx-auto px-8 pb-24">
      <h2 className="text-2xl font-bold mb-6 text-center">Agenda tu clase</h2>

      {cargandoHorarios ? (
        <p className="text-center text-white/50">
          Cargando huecos disponibles…
        </p>
      ) : (
        <>
          <CalendarioMes
            fechasSeleccionadas={fechaSeleccionada ? [fechaSeleccionada] : []}
            onSeleccionarFecha={seleccionarFecha}
            diasDestacados={diasDestacados}
          />

          {fechaSeleccionada && (
            <div className="mt-8">
              <FranjaHoras
                titulo="Mañana"
                horas={HORAS_MANANA}
                disponibles={horasDelDia}
                seleccionada={horaSeleccionada}
                onSeleccionar={setHoraSeleccionada}
              />
              <FranjaHoras
                titulo="Tarde"
                horas={HORAS_TARDE}
                disponibles={horasDelDia}
                seleccionada={horaSeleccionada}
                onSeleccionar={setHoraSeleccionada}
              />

              {horaSeleccionada && (
                <button
                  onClick={reservar}
                  className="mt-2 w-full px-6 py-3 border border-white text-sm tracking-widest uppercase hover:bg-white hover:text-black transition-colors"
                >
                  Reservar {formatearFecha(fechaSeleccionada)} — {horaSeleccionada}
                </button>
              )}
            </div>
          )}

          <AnimatePresence>
            {mensaje && (
              <motion.div
                ref={mensajeRef}
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.3 }}
                className={`mt-8 flex items-center justify-center gap-3 border px-6 py-4 text-center ${
                  tipoMensaje === 'exito'
                    ? 'border-green-400/40 text-green-300'
                    : 'border-red-400/40 text-red-300'
                }`}
              >
                {tipoMensaje === 'exito' ? (
                  <FaCircleCheck className="text-xl shrink-0" />
                ) : (
                  <FaCircleExclamation className="text-xl shrink-0" />
                )}
                <span>{mensaje}</span>
              </motion.div>
            )}
          </AnimatePresence>
        </>
      )}
    </div>
  )
}

export default CalendarioReservas
