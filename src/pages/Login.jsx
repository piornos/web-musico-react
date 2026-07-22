import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext.jsx'

function Login() {
  const { login } = useAuth()
  const navigate = useNavigate()
  const [error, setError] = useState('')
  const [enviando, setEnviando] = useState(false)

  async function handleSubmit(e) {
    e.preventDefault()
    setError('')
    setEnviando(true)

    const datos = new FormData(e.target)
    const resultado = await login(datos.get('email'), datos.get('password'))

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
        <h1 className="text-3xl font-bold text-center mb-2">Iniciar sesión</h1>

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
          placeholder="Contraseña"
          required
          className="bg-transparent border-b border-white/30 py-2 focus:outline-none focus:border-white transition-colors placeholder:text-white/40"
        />

        {error && <p className="text-sm text-red-400">{error}</p>}

        <button
          type="submit"
          disabled={enviando}
          className="mt-2 px-7 py-3 border border-white text-sm tracking-widest uppercase hover:bg-white hover:text-black transition-colors disabled:opacity-40"
        >
          {enviando ? 'Entrando…' : 'Entrar'}
        </button>

        <p className="text-sm text-white/50 text-center">
          ¿No tienes cuenta?{' '}
          <Link to="/registro" className="underline hover:text-white">
            Regístrate
          </Link>
        </p>
      </form>
    </div>
  )
}

export default Login
