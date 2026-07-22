import { Navigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext.jsx'

function RutaProtegida({ children }) {
  const { usuario, cargando } = useAuth()

  if (cargando) {
    return (
      <div className="bg-black text-white min-h-screen flex items-center justify-center">
        <p className="text-white/50">Cargando…</p>
      </div>
    )
  }

  if (!usuario) {
    return <Navigate to="/login" replace />
  }

  return children
}

export default RutaProtegida
