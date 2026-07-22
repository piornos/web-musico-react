import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext.jsx'

function Registro() {
  const { registro } = useAuth()
  const navigate = useNavigate()
  const [error, setError] = useState('')
  const [enviando, setEnviando] = useState(false)

  async function handleSubmit(e) {
    e.preventDefault()
    setError('')
    setEnviando(true)

    const datos = new FormData(e.target)
    const resultado = await registro(
      datos.get('nombre'),
      datos.get('email'),
      datos.get('password')
    )

    setEnviando(false)

    if (resultado.ok) {
      navigate('/panel')
    } else {
      setError(resultado.error)
    }
  }

  return (
    <div className="bg-black text-white min-h-screen flex items-center justify-center px-6 py-20">
      <form
        onSubmit={handleSubmit}
        className="w-full max-w-sm flex flex-col gap-6"
      >
        <h1 className="text-3xl font-bold text-center mb-2">Crear cuenta</h1>

        <input
          name="nombre"
          type="text"
          placeholder="Nombre"
          required
          className="bg-transparent border-b border-white/30 py-2 focus:outline-none focus:border-white transition-colors placeholder:text-white/40"
        />
        <input
          name="email"
          type="email"
          placeholder="Email"
          required
          className="bg-transparent border-b border-white/30 py-2 focus:outline-none focus:border-white transition-colors placeholder:text-white/40"
        />
        <input
          name="password"
          type="password"
          placeholder="Contraseña (mínimo 6 caracteres)"
          required
          minLength={6}
          className="bg-transparent border-b border-white/30 py-2 focus:outline-none focus:border-white transition-colors placeholder:text-white/40"
        />

        {error && <p className="text-sm text-red-400">{error}</p>}

        <button
          type="submit"
          disabled={enviando}
          className="mt-2 px-7 py-3 border border-white text-sm tracking-widest uppercase hover:bg-white hover:text-black transition-colors disabled:opacity-40"
        >
          {enviando ? 'Creando cuenta…' : 'Registrarme'}
        </button>

        <p className="text-sm text-white/50 text-center">
          ¿Ya tienes cuenta?{' '}
          <Link to="/login" className="underline hover:text-white">
            Inicia sesión
          </Link>
        </p>
      </form>
    </div>
  )
}

export default Registro
