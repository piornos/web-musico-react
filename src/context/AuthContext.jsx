import { createContext, useContext, useEffect, useState } from 'react'

const AuthContext = createContext(null)

export function AuthProvider({ children }) {
  const [usuario, setUsuario] = useState(null)
  const [cargando, setCargando] = useState(true)
  const [csrfToken, setCsrfToken] = useState('')

  useEffect(() => {
    fetch('/api/me.php')
      .then((res) => res.json())
      .then((data) => {
        setUsuario(data.usuario)
        setCsrfToken(data.csrfToken)
      })
      .catch(() => setUsuario(null))
      .finally(() => setCargando(false))
  }, [])

  async function actualizarUsuario() {
    const respuesta = await fetch('/api/me.php')
    const datos = await respuesta.json()
    setUsuario(datos.usuario)
    setCsrfToken(datos.csrfToken)
  }

  async function login(email, password) {
    const datos = new FormData()
    datos.append('email', email)
    datos.append('password', password)
    datos.append('csrf_token', csrfToken)
    const respuesta = await fetch('/api/login.php', { method: 'POST', body: datos })
    const resultado = await respuesta.json()
    if (resultado.ok) await actualizarUsuario()
    return resultado
  }

  async function registro(nombre, email, password) {
    const datos = new FormData()
    datos.append('nombre', nombre)
    datos.append('email', email)
    datos.append('password', password)
    datos.append('csrf_token', csrfToken)
    const respuesta = await fetch('/api/register.php', { method: 'POST', body: datos })
    const resultado = await respuesta.json()
    if (resultado.ok) await actualizarUsuario()
    return resultado
  }

  async function logout() {
    const datos = new FormData()
    datos.append('csrf_token', csrfToken)
    await fetch('/api/logout.php', { method: 'POST', body: datos })
    setUsuario(null)
  }

  return (
    <AuthContext.Provider
      value={{ usuario, cargando, csrfToken, login, registro, logout }}
    >
      {children}
    </AuthContext.Provider>
  )
}

export function useAuth() {
  return useContext(AuthContext)
}
