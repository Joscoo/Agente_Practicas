import {
  FaGraduationCap,
  FaLightbulb,
  FaBars,
  FaTimes,
  FaRobot,
  FaBrain,
  FaMagic
} from 'react-icons/fa'
import { useState, useEffect } from 'react'
import './App.css'

function App() {
  const [menuOpen, setMenuOpen] = useState(false)

  useEffect(() => {
    // window.scrollTo({ top: 0, left: 0, behavior: 'auto' })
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
      <section id="inicio" className="py-12 md:py-16 text-center relative overflow-hidden">
        {/* Efectos de fondo */}
        <div className="absolute inset-0 bg-gradient-to-br from-espoch-green-light/10 via-transparent to-espoch-green-light/10"></div>
        <div className="absolute top-10 left-10 w-20 h-20 bg-espoch-green-light/20 rounded-full blur-2xl animate-pulse"></div>
        <div className="absolute bottom-10 right-10 w-32 h-32 bg-espoch-green-light/20 rounded-full blur-3xl animate-pulse" style={{animationDelay: '1s'}}></div>
        
        <div className="container mx-auto px-4 max-w-4xl relative z-10">
          {/* Badge de IA */}
          <div className="inline-flex items-center bg-gradient-to-r from-espoch-green to-espoch-green-dark text-white px-6 py-2 rounded-full shadow-lg mb-6">
            <FaRobot className="mr-2 text-xl" />
            <span className="font-bold text-sm tracking-wide">AGENTE INTELIGENTE ESPECIALIZADO</span>
          </div>
          
          <h2 className="text-3xl md:text-4xl font-bold mb-4 text-gray-800">
            Asistente de Teleeducación
            <span className="block text-espoch-green mt-2">Potenciado por IA</span>
          </h2>
          <p className="text-base md:text-lg text-gray-600 mb-6">
            Agente inteligente para la creación de resultados de aprendizaje y planificación de actividades interactivas
          </p>
          <div className="bg-white border-2 border-espoch-green rounded-xl p-6 text-left max-w-3xl mx-auto shadow-xl">
            <div className="flex items-center mb-4">
              <div className="w-12 h-12 bg-espoch-green rounded-lg flex items-center justify-center mr-3">
                <FaBrain className="text-white text-2xl" />
              </div>
              <h3 className="font-bold text-espoch-green text-lg">
                Diseño Curricular Inteligente
              </h3>
            </div>
            <p className="text-gray-700 text-sm mb-4">
              Sistema de <strong>agentes especializados en pedagogía</strong> que combina <strong>Taxonomía de Bloom revisada</strong>, 
              criterios de calidad <strong>CACES</strong> y <strong>metodologías activas</strong> para 
              generar componentes curriculares de alta calidad académica de forma automatizada.
            </p>
            <div className="grid md:grid-cols-2 gap-4 text-sm">
              <div className="bg-espoch-green-light/10 p-4 rounded-lg">
                <div className="flex items-center mb-2">
                  <FaMagic className="text-espoch-green mr-2" />
                  <p className="font-semibold text-espoch-green">Resultados de Aprendizaje:</p>
                </div>
                <p className="text-gray-600">El agente infiere automáticamente niveles cognitivos, integra contenidos y valida calidad pedagógica</p>
              </div>
              <div className="bg-espoch-green-light/10 p-4 rounded-lg">
                <div className="flex items-center mb-2">
                  <FaMagic className="text-espoch-green mr-2" />
                  <p className="font-semibold text-espoch-green">Planificación de Actividades:</p>
                </div>
                <p className="text-gray-600">El agente diseña planificaciones completas con alineación taxonómica y criterios de evaluación</p>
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
            text="El agente genera resultados medibles con inferencia automática del nivel cognitivo y validación CACES instantánea"
          />
          <Feature
            icon={<FaLightbulb />}
            title="Planificación de Actividades"
            text="El agente diseña planificaciones estructuradas con alineación pedagógica, recursos y rúbricas de evaluación"
          />
          <Feature
            icon={<FaRobot />}
            title="Agente IA Especializado"
            text="Sistema inteligente con experiencia en diseño curricular y pedagogía activa que trabaja autónomamente"
          />
        </div>
      </section>

      {/* Cómo funciona */}
      <section className="py-16 bg-gradient-to-br from-espoch-green to-espoch-green-dark text-white relative overflow-hidden">
        {/* Elementos decorativos */}
        <div className="absolute top-0 right-0 w-64 h-64 bg-white/5 rounded-full -mr-32 -mt-32"></div>
        <div className="absolute bottom-0 left-0 w-48 h-48 bg-white/5 rounded-full -ml-24 -mb-24"></div>
        
        <div className="container mx-auto px-4 max-w-5xl relative z-10">
          <div className="text-center mb-4">
            <div className="inline-flex items-center bg-white/20 backdrop-blur-sm px-6 py-2 rounded-full mb-4">
              <FaBrain className="mr-2 text-xl" />
              <span className="font-bold text-sm tracking-wide">FUNCIONAMIENTO DEL AGENTE</span>
            </div>
          </div>
          <h2 className="text-3xl md:text-4xl font-bold text-center mb-4">
            ¿Cómo trabaja el agente inteligente?
          </h2>
          <p className="text-center text-lg mb-10 opacity-90">
            Proceso automatizado de diseño curricular en dos fases
          </p>
          
          <div className="grid md:grid-cols-2 gap-8">
            <div className="bg-white/10 backdrop-blur-sm rounded-xl p-6 border-2 border-white/30 shadow-2xl transform hover:scale-105 transition-transform duration-300">
              <div className="flex items-center mb-4">
                <div className="w-12 h-12 rounded-full bg-white text-espoch-green font-bold flex items-center justify-center text-xl mr-3 shadow-lg">
                  1
                </div>
                <h3 className="text-xl font-bold">Fase 1: Generación de RA</h3>
              </div>
              <div className="mb-4">
                <div className="inline-flex items-center bg-white/20 px-3 py-1 rounded-full text-xs font-bold mb-3">
                  <FaRobot className="mr-1" /> AGENTE ACTIVO
                </div>
              </div>
              <ul className="space-y-3 text-sm opacity-90">
                <li className="flex items-start bg-white/5 p-3 rounded-lg">
                  <span className="text-white mr-2 font-bold text-lg">•</span>
                  <span>Tú proporcionas: <strong>tema</strong> y <strong>contenidos</strong> de tu unidad</span>
                </li>
                <li className="flex items-start bg-white/5 p-3 rounded-lg">
                  <span className="text-white mr-2 font-bold text-lg">•</span>
                  <span>El agente <strong>analiza y clasifica</strong> automáticamente el nivel cognitivo</span>
                </li>
                <li className="flex items-start bg-white/5 p-3 rounded-lg">
                  <span className="text-white mr-2 font-bold text-lg">•</span>
                  <span>Resultado: <strong>RA completo validado</strong> con análisis pedagógico CACES</span>
                </li>
              </ul>
            </div>

            <div className="bg-white/10 backdrop-blur-sm rounded-xl p-6 border-2 border-white/30 shadow-2xl transform hover:scale-105 transition-transform duration-300">
              <div className="flex items-center mb-4">
                <div className="w-12 h-12 rounded-full bg-white text-espoch-green font-bold flex items-center justify-center text-xl mr-3 shadow-lg">
                  2
                </div>
                <h3 className="text-xl font-bold">Fase 2: Planificación de Actividades</h3>
              </div>
              <div className="mb-4">
                <div className="inline-flex items-center bg-white/20 px-3 py-1 rounded-full text-xs font-bold mb-3">
                  <FaRobot className="mr-1" /> AGENTE ACTIVO
                </div>
              </div>
              <ul className="space-y-3 text-sm opacity-90">
                <li className="flex items-start bg-white/5 p-3 rounded-lg">
                  <span className="text-white mr-2 font-bold text-lg">•</span>
                  <span>Tú proporcionas el <strong>RA generado</strong> en la fase anterior</span>
                </li>
                <li className="flex items-start bg-white/5 p-3 rounded-lg">
                  <span className="text-white mr-2 font-bold text-lg">•</span>
                  <span>El agente <strong>diseña la planificación completa</strong> con nivel taxonómico alineado</span>
                </li>
                <li className="flex items-start bg-white/5 p-3 rounded-lg">
                  <span className="text-white mr-2 font-bold text-lg">•</span>
                  <span>Resultado: <strong>Planificación detallada</strong> con pasos, recursos y rúbricas</span>
                </li>
              </ul>
            </div>
          </div>

          <div className="mt-8 text-center bg-white/10 backdrop-blur-sm rounded-lg p-4 border border-white/20">
            <p className="text-sm">
              <strong>Inteligencia Artificial Pedagógica:</strong> El agente garantiza coherencia automática entre ambos componentes curriculares
            </p>
          </div>
        </div>
      </section>

      {/* Chatbot Resultados */}
      <ChatbotSection
        id="resultados"
        stepNumber="1"
        stepLabel="FASE 1: AGENTE DE RESULTADOS"
        title="Generador Inteligente de Resultados de Aprendizaje"
        description="Agente especializado en diseño curricular basado en competencias, Taxonomía de Bloom y criterios CACES"
        chatbotUrl="https://rectangularly-unsalutatory-bev.ngrok-free.dev/chatbot/EDW7oOzdb03w7zv8"
        instructions={[
          {
            title: "Tú proporcionas:",
            items: [
              "Tema de la Unidad didáctica",
              "Contenidos específicos que se abordarán"
            ]
          },
          {
            title: "¿Qué hace el agente?",
            items: [
              "Analiza automáticamente el tipo de conocimiento en tus contenidos",
              "Infiere el nivel cognitivo apropiado (Bloom revisado)",
              "Genera un RA completo con estructura de 4 componentes",
              "Valida calidad según criterios CACES instantáneamente",
              "Proporciona justificación pedagógica de cada decisión"
            ]
          },
          {
            title: "Capacidades del agente:",
            items: [
              "Inferencia automática del nivel taxonómico sin intervención humana",
              "Integración inteligente de contenidos sin enumeración",
              "Validación instantánea: Claridad, Medibilidad, Alineación",
              "Redacción profesional con estructura probada"
            ]
          }
        ]}
      />

      {/* Separador con indicador de flujo */}
      <div className="py-8 bg-white">
        <div className="container mx-auto px-4 max-w-4xl">
          <div className="flex items-center justify-center">
            <div className="flex-1 border-t-2 border-dashed border-espoch-green"></div>
            <div className="px-6 py-3 bg-gradient-to-r from-espoch-green to-espoch-green-dark text-white font-bold rounded-full mx-4 text-sm shadow-lg flex items-center">
              <FaRobot className="mr-2" />
              EL AGENTE ESPERA TU RA
            </div>
            <div className="flex-1 border-t-2 border-dashed border-espoch-green"></div>
          </div>
          <div className="text-center mt-4 bg-espoch-green-light/20 p-4 rounded-lg">
            <p className="text-gray-700 text-sm font-semibold">
              Copia el Resultado de Aprendizaje generado arriba y úsalo en la siguiente fase para crear la planificación de actividades
            </p>
          </div>
        </div>
      </div>

      {/* Chatbot Actividades */}
      <ChatbotSection
        id="actividades"
        stepNumber="2"
        stepLabel="FASE 2: AGENTE DE PLANIFICACIÓN"
        title="Planificador Inteligente de Actividades Interactivas"
        description="Agente especializado en diseño de planificaciones didácticas estructuradas con metodologías activas y evaluación alineada"
        chatbotUrl="https://rectangularly-unsalutatory-bev.ngrok-free.dev/chatbot/IwWDKQwlEKgxW4Xy"
        instructions={[
          {
            title: "Tú proporcionas:",
            items: [
              "Resultado de Aprendizaje (RA) generado en la Fase 1"
            ]
          },
          {
            title: "¿Qué crea el agente?",
            items: [
              "Planificación completa de la actividad interactiva",
              "Secuencia didáctica paso a paso con tiempos",
              "Lista de recursos pedagógicos y tecnológicos necesarios",
              "Rúbrica de evaluación con criterios medibles (100%)",
              "Análisis de coherencia pedagógica automático"
            ]
          },
          {
            title: "Capacidades del agente:",
            items: [
              "Selección automática del tipo de actividad según nivel del RA",
              "Garantiza alineación cognitiva con el nivel taxonómico",
              "Calcula duración realista basada en complejidad pedagógica",
              "Determina modalidad óptima (Individual/Parejas/Grupos)",
              "Bloquea actividades pasivas para RAs de alto nivel"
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

        <div className="bg-white rounded-lg shadow-lg overflow-visible transition-all duration-300" style={{ minHeight: loaded ? '800px' : 'auto' }}>
          {!loaded ? (
            <div className="flex flex-col items-center justify-center py-16 px-4">
              <div className="mb-6 text-center max-w-md">
                <div className="inline-flex items-center justify-center w-20 h-20 bg-espoch-green rounded-full mb-4 shadow-lg">
                  <FaRobot className="text-white text-4xl" />
                </div>
                <h3 className="text-xl font-bold text-gray-800 mb-2">
                  Agente Inteligente Listo
                </h3>
                <p className="text-gray-600 text-sm">
                  Haz clic para activar el agente especializado y comenzar la conversación
                </p>
              </div>
              <button
                onClick={() => setLoaded(true)}
                className="bg-gradient-to-r from-espoch-green to-espoch-green-dark hover:from-espoch-green-dark hover:to-espoch-green text-white px-10 py-4 rounded-lg text-lg font-semibold transition shadow-lg hover:shadow-xl transform hover:scale-105 flex items-center"
              >
                <FaBrain className="mr-2" />
                Activar Agente IA
              </button>
            </div>
          ) : (
            <div style={{ height: '800px', overflow: 'hidden' }}>
              <iframe
                src={chatbotUrl}
                className="w-full h-full"
                style={{ border: 'none' }}
                allow="microphone"
                title={title}
              />
            </div>
          )}
        </div>
      </div>
    </section>
  )
}
