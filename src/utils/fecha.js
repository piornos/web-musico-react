export function formatearFecha(fechaISO) {
  const [anio, mes, dia] = fechaISO.split('-')
  return `${dia}-${mes}-${anio}`
}
