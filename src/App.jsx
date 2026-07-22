import { Routes, Route } from 'react-router-dom'
import Navbar from './components/Navbar.jsx'
import Biografia from './pages/Biografia.jsx'
import Escuela from './pages/Escuela.jsx'
import GuitarSafaris from './pages/GuitarSafaris.jsx'
import Galeria from './pages/Galeria.jsx'
import Contacto from './pages/Contacto.jsx'
import PoliticaCookies from './pages/PoliticaCookies.jsx'
import Registro from './pages/Registro.jsx'
import Login from './pages/Login.jsx'
import Panel from './pages/Panel.jsx'
import Footer from './components/Footer.jsx'
import CookieConsent from './components/CookieConsent.jsx'
import RutaProtegida from './components/RutaProtegida.jsx'
import ScrollToTop from './components/ScrollToTop.jsx'


function App() {
  return (
     <>
      <ScrollToTop />
      <Navbar />
    <Routes>
      <Route path="/" element={<Biografia />} />
      <Route path="/escuela" element={<Escuela />} />
      <Route path="/guitar-safaris" element={<GuitarSafaris />} />
      <Route path="/galeria" element={<Galeria />} />
      <Route path="/contacto" element={<Contacto />} />
      <Route path="/politica-cookies" element={<PoliticaCookies />} />
      <Route path="/registro" element={<Registro />} />
      <Route path="/login" element={<Login />} />
      <Route
        path="/panel"
        element={
          <RutaProtegida>
            <Panel />
          </RutaProtegida>
        }
      />
    </Routes>
          <Footer />
          <CookieConsent />
        </>
  )
}

export default App
