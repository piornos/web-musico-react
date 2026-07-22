import { useState } from 'react'
import { NavLink, Link, useNavigate } from 'react-router-dom'
import { FaCircleUser, FaBars, FaXmark } from 'react-icons/fa6'
import { useAuth } from '../context/AuthContext.jsx'

function Navbar() {
  const { usuario, logout } = useAuth()
  const navigate = useNavigate()
  const [menuAbierto, setMenuAbierto] = useState(false)

  const linkClass = ({ isActive }) =>
    isActive
      ? 'text-white text-sm tracking-widest uppercase border-b border-white pb-1'
      : 'text-white/60 hover:text-white text-sm tracking-widest uppercase pb-1 border-b border-transparent transition-colors'

  const linkClassMovil = ({ isActive }) =>
    `block py-3 text-lg tracking-widest uppercase ${
      isActive ? 'text-white' : 'text-white/60'
    }`

  async function handleLogout() {
    await logout()
    setMenuAbierto(false)
    navigate('/')
  }

  function cerrarMenu() {
    setMenuAbierto(false)
  }

  return (
    <nav className="sticky top-0 z-20 bg-black border-b border-white/10">
      <div className="flex items-center justify-between px-8 py-5">
        <Link
          to="/"
          onClick={cerrarMenu}
          className="text-lg font-bold tracking-[0.2em] text-white"
        >
          NOMBRE ARTISTA
        </Link>

        <div className="hidden md:flex items-center gap-8">
          <NavLink to="/" className={linkClass} end>Biografía</NavLink>
          <NavLink to="/escuela" className={linkClass}>Escuela</NavLink>
          <NavLink to="/guitar-safaris" className={linkClass}>Proyecto</NavLink>
          <NavLink to="/galeria" className={linkClass}>Galería</NavLink>
          <NavLink to="/contacto" className={linkClass}>Contacto</NavLink>

          {usuario ? (
            <>
              <NavLink
                to="/panel"
                aria-label="Mi panel"
                className="text-white/60 hover:text-white transition-colors text-xl"
              >
                <FaCircleUser />
              </NavLink>
              <button
                onClick={handleLogout}
                className="text-white/60 hover:text-white text-sm tracking-widest uppercase transition-colors"
              >
                Cerrar sesión
              </button>
            </>
          ) : (
            <NavLink
              to="/login"
              aria-label="Iniciar sesión"
              className="text-white/60 hover:text-white transition-colors text-xl"
            >
              <FaCircleUser />
            </NavLink>
          )}
        </div>

        <button
          onClick={() => setMenuAbierto((v) => !v)}
          aria-label="Abrir menú"
          className="md:hidden text-white text-2xl"
        >
          {menuAbierto ? <FaXmark /> : <FaBars />}
        </button>
      </div>

      {menuAbierto && (
        <div className="md:hidden px-8 pb-6 flex flex-col border-t border-white/10">
          <NavLink to="/" className={linkClassMovil} end onClick={cerrarMenu}>
            Biografía
          </NavLink>
          <NavLink to="/escuela" className={linkClassMovil} onClick={cerrarMenu}>
            Escuela
          </NavLink>
          <NavLink to="/guitar-safaris" className={linkClassMovil} onClick={cerrarMenu}>
            Proyecto
          </NavLink>
          <NavLink to="/galeria" className={linkClassMovil} onClick={cerrarMenu}>
            Galería
          </NavLink>
          <NavLink to="/contacto" className={linkClassMovil} onClick={cerrarMenu}>
            Contacto
          </NavLink>

          {usuario ? (
            <>
              <NavLink to="/panel" className={linkClassMovil} onClick={cerrarMenu}>
                Mi Panel
              </NavLink>
              <button
                onClick={handleLogout}
                className="text-left py-3 text-lg tracking-widest uppercase text-white/60"
              >
                Cerrar sesión
              </button>
            </>
          ) : (
            <NavLink to="/login" className={linkClassMovil} onClick={cerrarMenu}>
              Iniciar sesión
            </NavLink>
          )}
        </div>
      )}
    </nav>
  )
}

export default Navbar
