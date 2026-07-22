import { useEffect, useMemo, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { Helmet } from 'react-helmet-async'
import { FaCircleCheck, FaArrowLeft } from 'react-icons/fa6'
import { useAuth } from '../context/AuthContext.jsx'
import CalendarioMes from '../components/CalendarioMes.jsx'
import { formatearFecha } from '../utils/fecha.js'

const HORAS_MANANA = ['09:00', '10:00', '11:00', '12:00', '13:00']
const HORAS_TARDE = ['16:00', '17:00', '18:00', '19:00', '20:00']

const ETIQUETAS_ESTADO = {
  confirmada: { texto: 'Confirmada', color: 'text-white/40' },
  finalizada: { texto: 'Finalizada', color: 'text-blue-300' },
  cancelada: { texto: 'Cancelada', color: 'text-red-400' },
}

function BloqueHorasAdmin({ titulo, horas, seleccionadas, onAlternar }) {
  return (
    <div className="mb-6">
      <p className="text-xs text-white/50 uppercase tracking-widest mb-2">
        {titulo}
      </p>
      <div className="flex flex-wrap gap-2">
        {horas.map((hora) => {
          const activa = seleccionadas.includes(hora)
          return (
            <button
              key={hora}
              onClick={() => onAlternar(hora)}
              className={`px-4 py-2 text-sm border border-white/40 hover:border-white transition-colors ${
                activa ? 'bg-white text-black border-white' : 'text-white/80'
              }`}
            >
              {hora}
            </button>
          )
        })}
      </div>
    </div>
  )
}

function BloqueHorasEstado({ titulo, horas, horariosDelDia, onCrear, onQuitar }) {
  return (
    <div className="mb-6">
      <p className="text-xs text-white/50 uppercase tracking-widest mb-2">
        {titulo}
      </p>
      <div className="flex flex-wrap gap-2">
        {horas.map((hora) => {
          const horario = horariosDelDia[hora]

          if (!horario) {
            return (
              <button
                key={hora}
                onClick={() => onCrear(hora)}
                className="px-4 py-2 text-sm border border-white/40 text-white/80 hover:border-white transition-colors"
              >
                {hora}
              </button>
            )
          }

          if (horario.disponible) {
            return (
              <button
                key={hora}
                onClick={() => onQuitar(horario.id)}
                className="px-4 py-2 text-sm border border-white bg-white text-black transition-colors"
              >
                {hora}
              </button>
            )
          }

          return (
            <span
              key={hora}
              className="px-4 py-2 text-sm border border-purple-400/40 text-purple-300 cursor-not-allowed"
            >
              {hora}
            </span>
          )
        })}
      </div>
    </div>
  )
}

function Panel() {
  const { usuario, csrfToken } = useAuth()
  const [misCitas, setMisCitas] = useState([])
  const [cargandoCitas, setCargandoCitas] = useState(true)
  const [mensajeCancelacion, setMensajeCancelacion] = useState('')

  const [todasLasCitas, setTodasLasCitas] = useState([])
  const [misHorarios, setMisHorarios] = useState([])
  const [fechasAdmin, setFechasAdmin] = useState([])
  const [horasSeleccionadas, setHorasSeleccionadas] = useState([])
  const [mensajeAdmin, setMensajeAdmin] = useState('')

  const [usuariosRegistrados, setUsuariosRegistrados] = useState([])
  const [usuarioSeleccionado, setUsuarioSeleccionado] = useState(null)
  const [cargandoHistorial, setCargandoHistorial] = useState(false)

  const [pestanaAdmin, setPestanaAdmin] = useState('huecos')

  useEffect(() => {
    cargarMisCitas()
    if (usuario.rol === 'superadmin') {
      cargarTodasLasCitas()
      cargarMisHorarios()
      cargarUsuarios()
    }
  }, [])

  async function cargarUsuarios() {
    const respuesta = await fetch('/api/usuarios/listar.php')
    const datos = await respuesta.json()
    setUsuariosRegistrados(datos.usuarios || [])
  }

  async function verHistorialUsuario(usuarioId) {
    setCargandoHistorial(true)
    const respuesta = await fetch(`/api/usuarios/historial.php?usuario_id=${usuarioId}`)
    const datos = await respuesta.json()
    setUsuarioSeleccionado(datos)
    setCargandoHistorial(false)
  }

  function volverAListadoUsuarios() {
    setUsuarioSeleccionado(null)
  }

  async function cargarMisCitas() {
    const respuesta = await fetch('/api/citas/mis-citas.php')
    const datos = await respuesta.json()
    setMisCitas(datos.citas || [])
    setCargandoCitas(false)
  }

  async function cargarTodasLasCitas() {
    const respuesta = await fetch('/api/citas/listar-admin.php')
    const datos = await respuesta.json()
    setTodasLasCitas(datos.citas || [])
  }

  async function cargarMisHorarios() {
    const respuesta = await fetch('/api/horarios/listar-admin.php')
    const datos = await respuesta.json()
    setMisHorarios(datos.horarios || [])
  }

  async function quitarHorario(horarioId) {
    const datosForm = new FormData()
    datosForm.append('horario_id', horarioId)
    datosForm.append('csrf_token', csrfToken)
    const respuesta = await fetch('/api/horarios/eliminar.php', {
      method: 'POST',
      body: datosForm,
    })
    const resultado = await respuesta.json()
    if (resultado.ok) {
      cargarMisHorarios()
    } else {
      setMensajeAdmin(resultado.error)
    }
  }

  async function cancelarCita(citaId) {
    const datosForm = new FormData()
    datosForm.append('cita_id', citaId)
    datosForm.append('csrf_token', csrfToken)
    const respuesta = await fetch('/api/citas/cancelar.php', {
      method: 'POST',
      body: datosForm,
    })
    const resultado = await respuesta.json()
    if (resultado.ok) {
      setMensajeCancelacion('Cita cancelada correctamente. El hueco vuelve a quedar disponible.')
      cargarMisCitas()
    }
  }

  function alternarFechaAdmin(fecha) {
    setFechasAdmin((prev) =>
      prev.includes(fecha) ? prev.filter((f) => f !== fecha) : [...prev, fecha]
    )
    setHorasSeleccionadas([])
    setMensajeAdmin('')
  }

  function alternarHora(hora) {
    setHorasSeleccionadas((prev) =>
      prev.includes(hora) ? prev.filter((h) => h !== hora) : [...prev, hora]
    )
  }

  async function guardarHuecos() {
    setMensajeAdmin('')
    for (const fecha of fechasAdmin) {
      for (const hora of horasSeleccionadas) {
        const datosForm = new FormData()
        datosForm.append('fecha', fecha)
        datosForm.append('hora', hora)
        datosForm.append('csrf_token', csrfToken)
        await fetch('/api/horarios/crear.php', { method: 'POST', body: datosForm })
      }
    }
    setMensajeAdmin(
      `${fechasAdmin.length * horasSeleccionadas.length} hueco(s) añadido(s) correctamente.`
    )
    setFechasAdmin([])
    setHorasSeleccionadas([])
    cargarTodasLasCitas()
    cargarMisHorarios()
  }

  const diasConHorarios = useMemo(
    () => [...new Set(misHorarios.map((h) => h.fecha))],
    [misHorarios]
  )

  const horariosDelDiaUnico = useMemo(() => {
    if (fechasAdmin.length !== 1) return null
    const mapa = {}
    misHorarios
      .filter((h) => h.fecha === fechasAdmin[0])
      .forEach((h) => {
        mapa[h.hora.slice(0, 5)] = h
      })
    return mapa
  }, [misHorarios, fechasAdmin])

  const hayHuecosAbiertosEnDia = horariosDelDiaUnico
    ? Object.values(horariosDelDiaUnico).some((h) => h.disponible)
    : false

  async function crearHorarioInstantaneo(hora) {
    const datosForm = new FormData()
    datosForm.append('fecha', fechasAdmin[0])
    datosForm.append('hora', hora)
    datosForm.append('csrf_token', csrfToken)
    await fetch('/api/horarios/crear.php', { method: 'POST', body: datosForm })
    cargarMisHorarios()
  }

  async function vaciarDia() {
    const abiertos = Object.values(horariosDelDiaUnico).filter(
      (h) => h.disponible
    )
    for (const horario of abiertos) {
      const datosForm = new FormData()
      datosForm.append('horario_id', horario.id)
      datosForm.append('csrf_token', csrfToken)
      await fetch('/api/horarios/eliminar.php', { method: 'POST', body: datosForm })
    }
    cargarMisHorarios()
  }

  return (
    <div className="bg-black text-white min-h-screen px-8 py-20">
      <Helmet>
        <title>Mi Panel — Nombre del Artista</title>
        <meta name="robots" content="noindex, nofollow" />
      </Helmet>

      <div className="max-w-3xl mx-auto flex flex-col gap-16">
        <div>
          <h1 className="text-4xl font-bold">Bienvenido, {usuario.nombre}</h1>
          <p className="text-white/60 mt-2">{usuario.email}</p>
        </div>

        <section>
          <h2 className="text-2xl font-bold mb-4">Mis clases</h2>
          {cargandoCitas ? (
            <p className="text-white/50">Cargando…</p>
          ) : misCitas.length === 0 ? (
            <p className="text-white/50">No tienes ninguna clase todavía.</p>
          ) : (
            <ul className="flex flex-col gap-3">
              {misCitas.map((cita) => {
                const etiqueta = ETIQUETAS_ESTADO[cita.estado_mostrado]

                return (
                  <li
                    key={cita.id}
                    className="flex items-center justify-between border-b border-white/10 pb-3"
                  >
                    <span>
                      {formatearFecha(cita.fecha)} — {cita.hora.slice(0, 5)}{' '}
                      <span
                        className={`ml-2 text-xs uppercase tracking-widest ${etiqueta.color}`}
                      >
                        {etiqueta.texto}
                      </span>
                    </span>
                    {cita.estado_mostrado === 'confirmada' && (
                      <button
                        onClick={() => cancelarCita(cita.id)}
                        className="text-sm text-red-400 hover:text-red-300 transition-colors"
                      >
                        Cancelar
                      </button>
                    )}
                  </li>
                )
              })}
            </ul>
          )}

          <AnimatePresence>
            {mensajeCancelacion && (
              <motion.div
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.3 }}
                className="mt-6 flex items-center gap-3 border border-green-400/40 text-green-300 px-6 py-4"
              >
                <FaCircleCheck className="text-xl shrink-0" />
                <span>{mensajeCancelacion}</span>
              </motion.div>
            )}
          </AnimatePresence>
        </section>

        {usuario.rol === 'superadmin' && (
          <section>
            <h2 className="text-2xl font-bold mb-6">Panel de administración</h2>

            <div className="flex gap-8 border-b border-white/10 mb-8">
              {[
                ['huecos', 'Gestionar huecos'],
                ['reservas', 'Todas las reservas'],
                ['usuarios', 'Usuarios'],
              ].map(([clave, etiqueta]) => (
                <button
                  key={clave}
                  onClick={() => setPestanaAdmin(clave)}
                  className={`pb-3 text-sm tracking-widest uppercase border-b transition-colors ${
                    pestanaAdmin === clave
                      ? 'text-white border-white'
                      : 'text-white/50 border-transparent hover:text-white'
                  }`}
                >
                  {etiqueta}
                </button>
              ))}
            </div>

            {pestanaAdmin === 'huecos' && (
              <div>
                <p className="text-white/60 mb-6">
                  Elige un día para ver y marcar/desmarcar sus horas al
                  instante, o selecciona varios días a la vez para abrir las
                  mismas horas en todos ellos de golpe.
                </p>

                <CalendarioMes
                  fechasSeleccionadas={fechasAdmin}
                  onSeleccionarFecha={alternarFechaAdmin}
                  diasDestacados={diasConHorarios}
                />

                {fechasAdmin.length === 1 && horariosDelDiaUnico && (
                  <div className="mt-8">
                    <BloqueHorasEstado
                      titulo="Mañana"
                      horas={HORAS_MANANA}
                      horariosDelDia={horariosDelDiaUnico}
                      onCrear={crearHorarioInstantaneo}
                      onQuitar={quitarHorario}
                    />
                    <BloqueHorasEstado
                      titulo="Tarde"
                      horas={HORAS_TARDE}
                      horariosDelDia={horariosDelDiaUnico}
                      onCrear={crearHorarioInstantaneo}
                      onQuitar={quitarHorario}
                    />
                    <p className="text-xs text-white/40 mb-4">
                      Blanco = abierto (pulsa para quitarlo) · Morado = ya
                      reservado, no se puede quitar · Sin marcar = pulsa
                      para abrirlo
                    </p>
                    {hayHuecosAbiertosEnDia && (
                      <button
                        onClick={vaciarDia}
                        className="text-sm text-red-400 hover:text-red-300 transition-colors"
                      >
                        Vaciar este día (quita todos los huecos abiertos, no
                        reservados)
                      </button>
                    )}
                  </div>
                )}

                {fechasAdmin.length > 1 && (
                  <div className="mt-8">
                    <p className="text-white/60 mb-4">
                      Has seleccionado {fechasAdmin.length} días. Marca las
                      horas que quieres abrir en todos ellos:
                    </p>
                    <BloqueHorasAdmin
                      titulo="Mañana"
                      horas={HORAS_MANANA}
                      seleccionadas={horasSeleccionadas}
                      onAlternar={alternarHora}
                    />
                    <BloqueHorasAdmin
                      titulo="Tarde"
                      horas={HORAS_TARDE}
                      seleccionadas={horasSeleccionadas}
                      onAlternar={alternarHora}
                    />

                    {horasSeleccionadas.length > 0 && (
                      <button
                        onClick={guardarHuecos}
                        className="px-6 py-3 border border-white text-sm tracking-widest uppercase hover:bg-white hover:text-black transition-colors"
                      >
                        Guardar{' '}
                        {fechasAdmin.length * horasSeleccionadas.length} hueco
                        {fechasAdmin.length * horasSeleccionadas.length > 1
                          ? 's'
                          : ''}
                      </button>
                    )}
                  </div>
                )}

                {mensajeAdmin && (
                  <p className="text-sm text-white/60 mt-6">{mensajeAdmin}</p>
                )}
              </div>
            )}

            {pestanaAdmin === 'reservas' && (
              <div>
                {todasLasCitas.length === 0 ? (
                  <p className="text-white/50">No hay reservas todavía.</p>
                ) : (
                  <ul className="flex flex-col gap-3">
                    {todasLasCitas.map((cita) => (
                      <li
                        key={cita.id}
                        className="border-b border-white/10 pb-3"
                      >
                        <span className="block">
                          {formatearFecha(cita.fecha)} —{' '}
                          {cita.hora.slice(0, 5)}
                        </span>
                        <span className="block text-white/60 text-sm">
                          {cita.nombre} ({cita.email})
                        </span>
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            )}

            {pestanaAdmin === 'usuarios' && (
              <div>
                {cargandoHistorial ? (
                  <p className="text-white/50">Cargando…</p>
                ) : usuarioSeleccionado ? (
                  <div>
                    <button
                      onClick={volverAListadoUsuarios}
                      className="flex items-center gap-2 text-sm text-white/60 hover:text-white transition-colors mb-6"
                    >
                      <FaArrowLeft />
                      Volver al listado
                    </button>

                    <p className="font-bold mb-1">
                      {usuarioSeleccionado.usuario.nombre}
                    </p>
                    <p className="text-white/60 text-sm mb-6">
                      {usuarioSeleccionado.usuario.email}
                    </p>

                    {usuarioSeleccionado.citas.length === 0 ? (
                      <p className="text-white/50">
                        Este usuario no tiene ninguna clase todavía.
                      </p>
                    ) : (
                      <ul className="flex flex-col gap-3">
                        {usuarioSeleccionado.citas.map((cita) => {
                          const etiqueta =
                            ETIQUETAS_ESTADO[cita.estado_mostrado]

                          return (
                            <li
                              key={cita.id}
                              className="border-b border-white/10 pb-3"
                            >
                              {formatearFecha(cita.fecha)} —{' '}
                              {cita.hora.slice(0, 5)}{' '}
                              <span
                                className={`ml-2 text-xs uppercase tracking-widest ${etiqueta.color}`}
                              >
                                {etiqueta.texto}
                              </span>
                            </li>
                          )
                        })}
                      </ul>
                    )}
                  </div>
                ) : usuariosRegistrados.length === 0 ? (
                  <p className="text-white/50">No hay usuarios registrados.</p>
                ) : (
                  <ul className="flex flex-col gap-3">
                    {usuariosRegistrados.map((u) => (
                      <li key={u.id} className="border-b border-white/10 pb-3">
                        <button
                          onClick={() => verHistorialUsuario(u.id)}
                          className="text-left hover:text-white/70 transition-colors"
                        >
                          <span className="font-medium">{u.nombre}</span>{' '}
                          <span className="text-white/50 text-sm">
                            ({u.email})
                          </span>
                        </button>
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            )}
          </section>
        )}
      </div>
    </div>
  )
}

export default Panel
