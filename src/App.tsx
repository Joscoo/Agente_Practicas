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
          <p className="text-base md:text-lg text-gray-600 mb-6">
            Herramientas inteligentes para la creación de resultados de
            aprendizaje y actividades interactivas para docentes
          </p>
          <div className="bg-espoch-green-light/20 border-l-4 border-espoch-green rounded-lg p-6 text-left max-w-3xl mx-auto">
            <h3 className="font-bold text-espoch-green mb-3 text-lg">
              Diseño Curricular Basado en IA
            </h3>
            <p className="text-gray-700 text-sm mb-4">
              Sistema especializado que combina <strong>Taxonomía de Bloom revisada</strong>, 
              criterios de calidad <strong>CACES</strong> y <strong>metodologías activas</strong> para 
              generar componentes curriculares de alta calidad académica.
            </p>
            <div className="grid md:grid-cols-2 gap-4 text-sm">
              <div>
                <p className="font-semibold text-espoch-green mb-1">Resultados de Aprendizaje:</p>
                <p className="text-gray-600">Inferencia automática de niveles cognitivos, integración de contenidos y validación pedagógica</p>
              </div>
              <div>
                <p className="font-semibold text-espoch-green mb-1">Actividades Interactivas:</p>
                <p className="text-gray-600">Alineación taxonómica, modalidades apropiadas y criterios de evaluación medibles</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="py-12 bg-white">
        <div className="container mx-auto px-4 grid md:grid-cols-3 gap-6 max-w-6xl">
          <Feature
            icon={<FaGraduationCap />}
            title="Resultados de Aprendizaje"
            text="Genera resultados medibles basados en Taxonomía de Bloom, con inferencia automática del nivel cognitivo y validación CACES"
          />
          <Feature
            icon={<FaLightbulb />}
            title="Actividades Interactivas"
            text="Diseña actividades estructuradas con alineación pedagógica, criterios de evaluación y metodologías activas"
          />
          <Feature
            icon={<FaChalkboardTeacher />}
            title="Asistencia IA Especializada"
            text="Expertos en diseño curricular y pedagogía activa que garantizan calidad académica en cada generación"
          />
        </div>
      </section>

      {/* Cómo funciona */}
      <section className="py-16 bg-gradient-to-br from-espoch-green to-espoch-green-dark text-white">
        <div className="container mx-auto px-4 max-w-5xl">
          <h2 className="text-3xl md:text-4xl font-bold text-center mb-4">
            ¿Cómo funciona?
          </h2>
          <p className="text-center text-lg mb-10 opacity-90">
            Sistema integrado de diseño curricular en dos pasos
          </p>
          
          <div className="grid md:grid-cols-2 gap-8">
            <div className="bg-white/10 backdrop-blur-sm rounded-xl p-6 border border-white/20">
              <div className="flex items-center mb-4">
                <div className="w-10 h-10 rounded-full bg-white text-espoch-green font-bold flex items-center justify-center text-xl mr-3">
                  1
                </div>
                <h3 className="text-xl font-bold">Genera tu Resultado de Aprendizaje</h3>
              </div>
              <ul className="space-y-2 text-sm opacity-90">
                <li className="flex items-start">
                  <span className="text-white mr-2 font-bold">•</span>
                  <span>Proporciona el <strong>tema</strong> y <strong>contenidos</strong> de tu unidad</span>
                </li>
                <li className="flex items-start">
                  <span className="text-white mr-2 font-bold">•</span>
                  <span>La IA infiere automáticamente el nivel cognitivo apropiado</span>
                </li>
                <li className="flex items-start">
                  <span className="text-white mr-2 font-bold">•</span>
                  <span>Obtienes un RA completo con análisis pedagógico y verificación CACES</span>
                </li>
              </ul>
            </div>

            <div className="bg-white/10 backdrop-blur-sm rounded-xl p-6 border border-white/20">
              <div className="flex items-center mb-4">
                <div className="w-10 h-10 rounded-full bg-white text-espoch-green font-bold flex items-center justify-center text-xl mr-3">
                  2
                </div>
                <h3 className="text-xl font-bold">Diseña Actividades Alineadas</h3>
              </div>
              <ul className="space-y-2 text-sm opacity-90">
                <li className="flex items-start">
                  <span className="text-white mr-2 font-bold">•</span>
                  <span>Usa el <strong>Resultado de Aprendizaje</strong> generado en el paso anterior</span>
                </li>
                <li className="flex items-start">
                  <span className="text-white mr-2 font-bold">•</span>
                  <span>La IA crea actividades con el nivel taxonómico correcto</span>
                </li>
                <li className="flex items-start">
                  <span className="text-white mr-2 font-bold">•</span>
                  <span>Obtienes instrucciones detalladas, recursos y criterios de evaluación</span>
                </li>
              </ul>
            </div>
          </div>

          <div className="mt-8 text-center">
            <p className="text-sm opacity-75">
              Nota: El sistema garantiza coherencia pedagógica entre ambos componentes
            </p>
          </div>
        </div>
      </section>

      {/* Chatbot Resultados */}
      <ChatbotSection
        id="resultados"
        stepNumber="1"
        stepLabel="PRIMER PASO"
        title="Generador de Resultados de Aprendizaje"
        description="Diseña Resultados de Aprendizaje basados en competencias, alineados con la Taxonomía de Bloom y criterios CACES"
        chatbotUrl="https://rectangularly-unsalutatory-bev.ngrok-free.dev/chatbot/EDW7oOzdb03w7zv8"
        instructions={[
          {
            title: "¿Qué necesitas proporcionar?",
            items: [
              "Tema de la Unidad",
              "Contenidos específicos de la unidad"
            ]
          },
          {
            title: "¿Qué genera el chatbot?",
            items: [
              "Un Resultado de Aprendizaje completo y medible",
              "Análisis pedagógico con nivel taxonómico inferido",
              "Verificación automática de criterios de calidad CACES",
              "Justificación de la selección del verbo y nivel cognitivo"
            ]
          },
          {
            title: "Características clave:",
            items: [
              "Inferencia automática del nivel taxonómico (Bloom revisado)",
              "Integración inteligente de contenidos sin enumeración",
              "Cumplimiento de criterios: Claridad, Medibilidad, Alineación",
              "Redacción con 4 componentes: Verbo + Objeto + Condición + Finalidad"
            ]
          }
        ]}
      />

      {/* Separador con indicador de flujo */}
      <div className="py-8 bg-white">
        <div className="container mx-auto px-4 max-w-4xl">
          <div className="flex items-center justify-center">
            <div className="flex-1 border-t-2 border-gray-300"></div>
            <div className="px-6 py-3 bg-espoch-green-light text-espoch-green font-bold rounded-full mx-4 text-sm">
              CONTINÚA CON EL SIGUIENTE PASO
            </div>
            <div className="flex-1 border-t-2 border-gray-300"></div>
          </div>
          <div className="text-center mt-4">
            <p className="text-gray-600 text-sm">
              Utiliza el Resultado de Aprendizaje generado arriba para crear actividades alineadas
            </p>
          </div>
        </div>
      </div>

      {/* Chatbot Actividades */}
      <ChatbotSection
        id="actividades"
        stepNumber="2"
        stepLabel="SEGUNDO PASO"
        title="Generador de Actividades Interactivas"
        description="Crea Actividades de Aprendizaje estructuradas, medibles y alineadas pedagógicamente con metodologías activas"
        chatbotUrl="https://rectangularly-unsalutatory-bev.ngrok-free.dev/chatbot/IwWDKQwlEKgxW4Xy"
        instructions={[
          {
            title: "¿Qué necesitas proporcionar?",
            items: [
              "Resultado de Aprendizaje (RA) de la unidad o tema"
            ]
          },
          {
            title: "¿Qué genera el chatbot?",
            items: [
              "Una Actividad Interactiva completa y detallada",
              "Instrucciones paso a paso con tiempos asignados",
              "Recursos necesarios y entregables específicos",
              "Criterios de evaluación medibles (100%)",
              "Análisis de coherencia pedagógica"
            ]
          },
          {
            title: "Características clave:",
            items: [
              "Selección automática del tipo de actividad según el nivel del RA",
              "Alineación cognitiva (la actividad respeta el nivel taxonómico)",
              "Duración realista basada en la complejidad",
              "Modalidad apropiada (Individual/Parejas/Grupos/Plenaria)",
              "Bloqueo de actividades pasivas para RAs de acción"
            ]
          }
        ]}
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

interface InstructionBlock {
  title: string
  items: string[]
}

interface ChatbotSectionProps {
  id: string
  stepNumber?: string
  stepLabel?: string
  title: string
  description: string
  chatbotUrl: string
  instructions?: InstructionBlock[]
}

function ChatbotSection({ id, stepNumber, stepLabel, title, description, chatbotUrl, instructions }: ChatbotSectionProps) {
  const [loaded, setLoaded] = useState(false)

  return (
    <section id={id} className="py-12 bg-gray-50">
      <div className="container mx-auto px-4 max-w-6xl">
        {/* Badge del paso */}
        {stepNumber && stepLabel && (
          <div className="flex justify-center mb-6">
            <div className="inline-flex items-center bg-espoch-green text-white px-6 py-2 rounded-full shadow-lg">
              <div className="w-8 h-8 rounded-full bg-white text-espoch-green font-bold flex items-center justify-center text-lg mr-3">
                {stepNumber}
              </div>
              <span className="font-bold text-sm tracking-wide">{stepLabel}</span>
            </div>
          </div>
        )}
        
        <div className="text-center mb-6">
          <h2 className="text-2xl md:text-3xl font-bold mb-3 text-gray-800">
            {title}
          </h2>
          <p className="text-gray-600 text-base max-w-3xl mx-auto">{description}</p>
        </div>

        {/* Instrucciones */}
        {instructions && instructions.length > 0 && (
          <div className="mb-8 grid md:grid-cols-3 gap-6">
            {instructions.map((block, idx) => (
              <div key={idx} className="bg-white p-6 rounded-lg shadow-md">
                <h3 className="font-bold text-espoch-green mb-3 text-lg">{block.title}</h3>
                <ul className="space-y-2">
                  {block.items.map((item, itemIdx) => (
                    <li key={itemIdx} className="text-sm text-gray-700 flex items-start">
                      <span className="text-espoch-green mr-2 font-bold">•</span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        )}

        <div className="bg-white rounded-lg shadow-lg overflow-hidden transition-all duration-300" style={{ minHeight: loaded ? '700px' : 'auto' }}>
          {!loaded ? (
            <div className="flex flex-col items-center justify-center py-16 px-4">
              <div className="mb-6 text-center max-w-md">
                <h3 className="text-xl font-bold text-gray-800 mb-2">
                  Asistente IA Listo para Usar
                </h3>
                <p className="text-gray-600 text-sm">
                  Haz clic en el botón para iniciar la conversación con el chatbot especializado
                </p>
              </div>
              <button
                onClick={() => setLoaded(true)}
                className="bg-espoch-green hover:bg-espoch-green-dark text-white px-10 py-4 rounded-lg text-lg font-semibold transition shadow-lg hover:shadow-xl transform hover:scale-105"
              >
                Iniciar Asistente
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
