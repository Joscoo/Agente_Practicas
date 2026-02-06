import {
  FaGraduationCap,
  FaLightbulb,
  FaChalkboardTeacher,
  FaBars,
  FaTimes
} from 'react-icons/fa'
import { useState, useEffect } from 'react'
import './App.css'

function App() {
  const [menuOpen, setMenuOpen] = useState(false)

  useEffect(() => {
    window.scrollTo({ top: 0, left: 0, behavior: 'auto' })
  }, [])

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id)
    if (element) {
      const offset = 80
      const elementPosition = element.getBoundingClientRect().top
      const offsetPosition = elementPosition + window.pageYOffset - offset

      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth'
      })
      setMenuOpen(false)
    }
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header/Navbar */}
      <header className="bg-espoch-green text-white shadow-lg sticky top-0 z-50">
        <div className="container mx-auto px-4 py-3">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-3">
              <div className="w-12 h-12 bg-white rounded-lg p-2 flex items-center justify-center">
                <img
                  src="/logo-espoch.svg"
                  alt="Logo ESPOCH"
                  className="w-full h-full object-contain"
                />
              </div>
              <div>
                <h1 className="text-lg md:text-xl font-bold">ESPOCH</h1>
                <p className="text-xs opacity-90">Asistente Educativo</p>
              </div>
            </div>

            <nav className="hidden md:flex space-x-6">
              <span onClick={() => scrollToSection('inicio')} className="hover:text-gray-200 cursor-pointer transition">
                Inicio
              </span>
              <span onClick={() => scrollToSection('resultados')} className="hover:text-gray-200 cursor-pointer transition">
                Resultados de Aprendizaje
              </span>
              <span onClick={() => scrollToSection('actividades')} className="hover:text-gray-200 cursor-pointer transition">
                Actividades Interactivas
              </span>
            </nav>

            <button
              onClick={() => setMenuOpen(!menuOpen)}
              className="md:hidden text-2xl"
            >
              {menuOpen ? <FaTimes /> : <FaBars />}
            </button>
          </div>

          {menuOpen && (
            <nav className="md:hidden mt-3 pb-3 space-y-1">
              <div onClick={() => scrollToSection('inicio')} className="py-2 cursor-pointer hover:text-gray-200 transition">Inicio</div>
              <div onClick={() => scrollToSection('resultados')} className="py-2 cursor-pointer hover:text-gray-200 transition">
                Resultados de Aprendizaje
              </div>
              <div onClick={() => scrollToSection('actividades')} className="py-2 cursor-pointer hover:text-gray-200 transition">
                Actividades Interactivas
              </div>
            </nav>
          )}
        </div>
      </header>

      {/* Hero */}
      <section id="inicio" className="py-12 md:py-16 text-center">
        <div className="container mx-auto px-4 max-w-4xl">
          <h2 className="text-3xl md:text-4xl font-bold mb-4 text-gray-800">
            Asistente de Teleeducación ESPOCH
          </h2>
          <p className="text-base md:text-lg text-gray-600">
            Herramientas inteligentes para la creación de resultados de
            aprendizaje y actividades interactivas para docentes
          </p>
        </div>
      </section>

      {/* Features */}
      <section className="py-12 bg-white">
        <div className="container mx-auto px-4 grid md:grid-cols-3 gap-6 max-w-6xl">
          <Feature
            icon={<FaGraduationCap />}
            title="Resultados de Aprendizaje"
            text="Genera resultados alineados con objetivos educativos"
          />
          <Feature
            icon={<FaLightbulb />}
            title="Actividades Interactivas"
            text="Crea actividades dinámicas para tus estudiantes"
          />
          <Feature
            icon={<FaChalkboardTeacher />}
            title="Asistencia IA"
            text="Facilita la planificación docente con IA"
          />
        </div>
      </section>

      {/* Chatbot Resultados */}
      <ChatbotSection
        id="resultados"
        title="Generador de Resultados de Aprendizaje"
        description="Crea resultados de aprendizaje efectivos con IA"
        chatbotUrl="https://rectangularly-unsalutatory-bev.ngrok-free.dev/chatbot/EDW7oOzdb03w7zv8"
      />

      {/* Chatbot Actividades */}
      <ChatbotSection
        id="actividades"
        title="Generador de Actividades Interactivas"
        description="Diseña actividades innovadoras con ayuda de IA"
        chatbotUrl="https://rectangularly-unsalutatory-bev.ngrok-free.dev/chatbot/IwWDKQwlEKgxW4Xy"
      />

      {/* Footer */}
      <footer className="bg-espoch-green text-white py-6">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-3 gap-6 mb-4 max-w-6xl mx-auto text-sm">
            <div>
              <h4 className="font-semibold mb-2">ESPOCH</h4>
              <p className="text-gray-100 text-xs">
                Escuela Superior Politécnica de Chimborazo
              </p>
            </div>
            <div>
              <h4 className="font-semibold mb-2">Contacto</h4>
              <p className="text-gray-100 text-xs">
                Riobamba, Ecuador<br />
                Panamericana Sur km 1 1/2
              </p>
            </div>
            <div>
              <h4 className="font-semibold mb-2">Recursos</h4>
              <ul className="text-gray-100 text-xs space-y-1">
                <li className="hover:text-white transition cursor-pointer">Guía de uso</li>
                <li className="hover:text-white transition cursor-pointer">Soporte técnico</li>
                <li className="hover:text-white transition cursor-pointer">Documentación</li>
              </ul>
            </div>
          </div>
          <div className="border-t border-espoch-green-dark pt-4 text-center text-xs text-gray-100">
            <p>&copy; 2026 ESPOCH. Todos los derechos reservados.</p>
          </div>
        </div>
      </footer>
    </div>
  )
}

export default App

/* ---------------- COMPONENTES ---------------- */

interface FeatureProps {
  icon: React.ReactNode
  title: string
  text: string
}

function Feature({ icon, title, text }: FeatureProps) {
  return (
    <div className="text-center p-4">
      <div className="w-14 h-14 mx-auto mb-3 flex items-center justify-center rounded-full bg-espoch-green-light text-espoch-green text-2xl">
        {icon}
      </div>
      <h3 className="text-lg font-semibold mb-2">{title}</h3>
      <p className="text-gray-600 text-sm">{text}</p>
    </div>
  )
}

interface ChatbotSectionProps {
  id: string
  title: string
  description: string
  chatbotUrl: string
}

function ChatbotSection({ id, title, description, chatbotUrl }: ChatbotSectionProps) {
  const [loaded, setLoaded] = useState(false)

  return (
    <section id={id} className="py-12 bg-gray-50">
      <div className="container mx-auto px-4 max-w-6xl">
        <div className="text-center mb-6">
          <h2 className="text-2xl md:text-3xl font-bold mb-3 text-gray-800">
            {title}
          </h2>
          <p className="text-gray-600 text-sm">{description}</p>
        </div>

        <div className="bg-white rounded-lg shadow-lg overflow-hidden transition-all duration-300" style={{ minHeight: loaded ? '700px' : 'auto' }}>
          {!loaded ? (
            <div className="flex items-center justify-center py-16">
              <button
                onClick={() => setLoaded(true)}
                className="bg-espoch-green hover:bg-espoch-green-dark text-white px-8 py-4 rounded-lg text-lg font-semibold transition shadow-md"
              >
                Cargar Chatbot
              </button>
            </div>
          ) : (
            <iframe
              src={chatbotUrl}
              className="w-full"
              style={{ height: '700px', border: 'none' }}
              allow="microphone"
              title={title}
            />
          )}
        </div>
      </div>
    </section>
  )
}
