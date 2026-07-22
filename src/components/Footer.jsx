import { Link } from 'react-router-dom'

function Footer() {
  return (
    <footer className="px-8 py-10 text-center text-xs tracking-widest uppercase text-white/40 bg-black border-t border-white/10 flex flex-col gap-3">
      <span>
        © {new Date().getFullYear()} Nombre del Artista — Todos los
        derechos reservados
      </span>
      <Link to="/politica-cookies" className="hover:text-white/70 transition-colors">
        Política de Cookies
      </Link>
    </footer>
  )
}

export default Footer
