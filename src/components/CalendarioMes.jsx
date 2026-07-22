import { useState } from 'react'

const DIAS_SEMANA = ['L', 'M', 'X', 'J', 'V', 'S', 'D']
const MESES = [
  'Enero', 'Febrero', 'Marzo', 'Abril', 'Mayo', 'Junio',
  'Julio', 'Agosto', 'Septiembre', 'Octubre', 'Noviembre', 'Diciembre',
]

function aFechaISO(anio, mes, dia) {
  const mm = String(mes + 1).padStart(2, '0')
  const dd = String(dia).padStart(2, '0')
  return `${anio}-${mm}-${dd}`
}

function CalendarioMes({ fechasSeleccionadas = [], onSeleccionarFecha, diasDestacados = [] }) {
  const hoy = new Date()
  const [vistaAnio, setVistaAnio] = useState(hoy.getFullYear())
  const [vistaMes, setVistaMes] = useState(hoy.getMonth())

  const primerDiaSemana = (new Date(vistaAnio, vistaMes, 1).getDay() + 6) % 7
  const diasEnMes = new Date(vistaAnio, vistaMes + 1, 0).getDate()
  const hoyISO = aFechaISO(hoy.getFullYear(), hoy.getMonth(), hoy.getDate())

  const celdas = []
  for (let i = 0; i < primerDiaSemana; i++) celdas.push(null)
  for (let dia = 1; dia <= diasEnMes; dia++) celdas.push(dia)

  function mesAnterior() {
    if (vistaMes === 0) {
      setVistaMes(11)
      setVistaAnio((a) => a - 1)
    } else {
      setVistaMes((m) => m - 1)
    }
  }

  function mesSiguiente() {
    if (vistaMes === 11) {
      setVistaMes(0)
      setVistaAnio((a) => a + 1)
    } else {
      setVistaMes((m) => m + 1)
    }
  }

  return (
    <div className="max-w-sm mx-auto">
      <div className="flex items-center justify-between mb-4">
        <button
          onClick={mesAnterior}
          aria-label="Mes anterior"
          className="text-white/60 hover:text-white transition-colors px-2 text-xl"
        >
          ‹
        </button>
        <span className="font-semibold">
          {MESES[vistaMes]} {vistaAnio}
        </span>
        <button
          onClick={mesSiguiente}
          aria-label="Mes siguiente"
          className="text-white/60 hover:text-white transition-colors px-2 text-xl"
        >
          ›
        </button>
      </div>

      <div className="grid grid-cols-7 gap-1 text-center text-xs text-white/40 mb-2">
        {DIAS_SEMANA.map((d) => (
          <span key={d}>{d}</span>
        ))}
      </div>

      <div className="grid grid-cols-7 gap-1">
        {celdas.map((dia, i) => {
          if (dia === null) return <span key={`vacio-${i}`} />

          const fechaISO = aFechaISO(vistaAnio, vistaMes, dia)
          const esPasado = fechaISO < hoyISO
          const estaDestacado = diasDestacados.includes(fechaISO)
          const estaSeleccionado = fechasSeleccionadas.includes(fechaISO)

          let colorTexto = 'text-white/80'
          if (estaSeleccionado) colorTexto = 'text-black'
          else if (esPasado) colorTexto = 'text-white/20'

          return (
            <button
              key={fechaISO}
              disabled={esPasado}
              onClick={() => onSeleccionarFecha(fechaISO)}
              className={`aspect-square rounded-full text-sm font-medium transition-colors relative ${colorTexto} ${
                esPasado ? 'cursor-not-allowed' : ''
              } ${
                estaSeleccionado
                  ? 'bg-white'
                  : !esPasado
                  ? 'hover:bg-white/10'
                  : ''
              }`}
            >
              {dia}
              {estaDestacado && !estaSeleccionado && (
                <span className="absolute bottom-1 left-1/2 -translate-x-1/2 w-1 h-1 rounded-full bg-purple-400" />
              )}
            </button>
          )
        })}
      </div>
    </div>
  )
}

export default CalendarioMes
