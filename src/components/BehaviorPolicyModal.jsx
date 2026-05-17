import { useState, useRef, useEffect } from 'react'

export default function BehaviorPolicyModal({ isOpen, onClose, onAccept, isBlocking = false }) {
  const [accepted, setAccepted] = useState(false)
  const [scrollProgress, setScrollProgress] = useState(0)
  const scrollContainerRef = useRef(null)

  useEffect(() => {
    if (isOpen) {
      setAccepted(false)
      setScrollProgress(0)
      // Prevent background scrolling
      document.body.style.overflow = 'hidden'
    } else {
      document.body.style.overflow = 'unset'
    }
    return () => {
      document.body.style.overflow = 'unset'
    }
  }, [isOpen])

  if (!isOpen) return null

  const handleScroll = () => {
    if (scrollContainerRef.current) {
      const { scrollTop, scrollHeight, clientHeight } = scrollContainerRef.current
      const totalScroll = scrollHeight - clientHeight
      if (totalScroll > 0) {
        const progress = (scrollTop / totalScroll) * 100
        setScrollProgress(Math.min(progress, 100))
      } else {
        setScrollProgress(100)
      }
    }
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    if (accepted && onAccept) {
      onAccept()
    }
  }

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-black/85 backdrop-blur-lg animate-fade-in">
      {/* Carbon overlay */}
      <div className="absolute inset-0 bg-carbon opacity-5 pointer-events-none" />

      {/* Modal Container */}
      <div className="bg-surface-container-lowest border border-white/10 w-full max-w-4xl h-[90vh] md:h-[85vh] flex flex-col clip-corner shadow-2xl relative animate-scale-up">
        {/* Neon accent top border line */}
        <div className="h-1 w-full bg-gradient-to-r from-primary/20 via-primary to-primary/20 shadow-glow-blue" />

        {/* Scroll Progress Bar */}
        <div className="w-full h-1 bg-neutral-900 relative">
          <div 
            className="h-full bg-primary shadow-glow-blue transition-all duration-100 ease-out" 
            style={{ width: `${scrollProgress}%` }}
          />
        </div>

        {/* Header */}
        <header className="p-6 md:p-8 border-b border-white/5 flex items-center justify-between bg-surface-container-lowest/80 backdrop-blur-md">
          <div className="flex items-center gap-4">
            <div className="p-2 border border-primary/30 text-primary bg-primary/5 clip-corner-sm flex items-center justify-center shrink-0">
              <span className="material-symbols-outlined text-2xl md:text-3xl">gavel</span>
            </div>
            <div>
              <span className="font-mono text-[9px] md:text-[10px] uppercase tracking-[0.3em] text-primary block leading-none mb-1">Top Speed Venezuela</span>
              <h2 className="font-anybody text-xl md:text-2xl font-black italic uppercase tracking-tight text-on-surface leading-tight">
                Políticas de <span className="text-primary text-neon">Comportamiento</span>
              </h2>
            </div>
          </div>
          
          {/* Close button - only show if NOT blocking */}
          {!isBlocking && (
            <button 
              onClick={onClose}
              className="text-outline hover:text-on-surface p-2 transition-colors duration-200"
              aria-label="Cerrar"
            >
              <span className="material-symbols-outlined text-2xl">close</span>
            </button>
          )}
        </header>

        {/* Scrollable Content */}
        <div 
          ref={scrollContainerRef}
          onScroll={handleScroll}
          className="flex-grow overflow-y-auto p-6 md:p-10 space-y-8 scrollbar-thin scrollbar-thumb-primary scrollbar-track-transparent text-on-surface-variant font-grotesk text-sm md:text-base leading-relaxed"
        >
          {/* Intro Warning */}
          <div className="bg-primary/5 border border-primary/20 p-5 clip-corner-sm flex items-start gap-4">
            <span className="material-symbols-outlined text-primary text-2xl shrink-0 mt-0.5">info</span>
            <div>
              <p className="font-anybody italic font-bold uppercase text-xs text-primary mb-1 tracking-wider">IMPORTANTE PARA TODOS LOS ASISTENTES Y PARTICIPANTES</p>
              <p className="text-xs text-on-surface-variant">
                Por favor, lea con detenimiento cada sección. La participación, inscripción de vehículos o asistencia al evento implica la aceptación total, incondicional e irrevocable de estas normas.
              </p>
            </div>
          </div>

          {/* Section 1 */}
          <section className="space-y-3">
            <div className="flex items-center gap-3">
              <span className="font-mono text-xs text-primary bg-primary/10 px-2 py-0.5 border border-primary/20">01</span>
              <h3 className="font-anybody text-base md:text-lg font-bold uppercase italic text-on-surface">Objetivo y Alcance</h3>
            </div>
            <p className="pl-0 md:pl-10 text-on-surface-variant text-sm text-justify">
              El objetivo primordial de estos Términos es garantizar la máxima seguridad de todos los asistentes, participantes, personal del Evento y las instalaciones, así como mantener el orden público y la sana convivencia durante el desarrollo del Evento. Estos Términos se aplican a la totalidad del recinto del Evento y son de estricto cumplimiento para todos los vehículos participantes y sus respectivos propietarios, conductores, equipos de apoyo y para cada asistente. La participación y/o asistencia al Evento implica la aceptación total, incondicional e irrevocable de estos Términos.
            </p>
          </section>

          {/* Section 2 */}
          <section className="space-y-3">
            <div className="flex items-center gap-3">
              <span className="font-mono text-xs text-primary bg-primary/10 px-2 py-0.5 border border-primary/20">02</span>
              <h3 className="font-anybody text-base md:text-lg font-bold uppercase italic text-on-surface">Definiciones Clave</h3>
            </div>
            <div className="pl-0 md:pl-10 grid grid-cols-1 md:grid-cols-2 gap-4 text-xs font-mono">
              <div className="bg-surface-container-low border border-white/5 p-4 clip-corner-sm">
                <span className="text-primary font-bold block mb-1">PARTICIPANTE:</span>
                <span className="text-outline">Cualquier persona que, como propietario o expositor, inscribe un vehículo para exhibir dentro del Evento.</span>
              </div>
              <div className="bg-surface-container-low border border-white/5 p-4 clip-corner-sm">
                <span className="text-primary font-bold block mb-1">ASISTENTE:</span>
                <span className="text-outline">Cualquier persona que ingresa al recinto del Evento como espectador o visitante.</span>
              </div>
              <div className="bg-surface-container-low border border-white/5 p-4 clip-corner-sm">
                <span className="text-primary font-bold block mb-1">PERSONAL DEL EVENTO:</span>
                <span className="text-outline">Organizadores, staff, seguridad, personal técnico, paramédicos y cualquier persona debidamente identificada que trabaje en la producción.</span>
              </div>
              <div className="bg-surface-container-low border border-white/5 p-4 clip-corner-sm">
                <span className="text-primary font-bold block mb-1">RECINTO DEL EVENTO:</span>
                <span className="text-outline">Todas las áreas delimitadas para la realización, incluyendo estacionamientos, áreas de exhibición, áreas comunes e instalaciones adyacentes.</span>
              </div>
            </div>
          </section>

          {/* Section 3 */}
          <section className="space-y-4">
            <div className="flex items-center gap-3">
              <span className="font-mono text-xs text-primary bg-primary/10 px-2 py-0.5 border border-primary/20">03</span>
              <h3 className="font-anybody text-base md:text-lg font-bold uppercase italic text-on-surface">Normas de Seguridad Obligatorias y Prohibiciones Estrictas</h3>
            </div>
            <p className="pl-0 md:pl-10 text-on-surface-variant text-sm text-justify">
              La seguridad es prioritaria. Se prohíbe estrictamente a todos los participantes la realización de cualquier maniobra o acción que ponga en riesgo la integridad física de personas, vehículos o las instalaciones, fuera de las áreas y momentos designados.
            </p>

            <div className="pl-0 md:pl-10 space-y-4">
              {/* 3.1 */}
              <div className="border-l-2 border-primary/50 pl-4 py-1 space-y-2">
                <h4 className="font-anybody text-xs font-bold text-on-surface uppercase tracking-wider">3.1 Pruebas Obligatorias y Seguridad del Vehículo</h4>
                <ul className="list-disc list-inside text-xs text-outline space-y-1 pl-2">
                  <li><strong className="text-on-surface">Inspección del vehículo:</strong> Durante las prácticas, el Personal del Evento inspeccionará los vehículos para verificar sus condiciones y que este si sea el vehículo inscrito.</li>
                  <li><strong className="text-on-surface">Extintor obligatorio:</strong> Por motivos de seguridad, todo vehículo participante debe llevar un extintor de incendios vigente.</li>
                </ul>
              </div>

              {/* 3.2 */}
              <div className="border-l-2 border-error/50 pl-4 py-1 space-y-2">
                <h4 className="font-anybody text-xs font-bold text-error uppercase tracking-wider flex items-center gap-2">
                  <span className="material-symbols-outlined text-[16px]">warning</span> 3.2 Maniobras Peligrosas (PROHIBICIONES ABSOLUTAS)
                </h4>
                <ul className="list-disc list-inside text-xs text-outline space-y-1 pl-2">
                  <li><strong className="text-on-surface">Derrapes (drifting), "donuts", trompos</strong> o cualquier maniobra que implique la pérdida intencionada de tracción en áreas no designadas para competición.</li>
                  <li><strong className="text-on-surface">Quema de cauchos (burnouts)</strong>; la inscripción del vehículo es únicamente para exposición.</li>
                  <li><strong className="text-on-surface">Movilidad imprudente</strong> dentro del área de exposición, parqueos o cualquier área común del recinto.</li>
                </ul>
              </div>

              {/* 3.3 */}
              <div className="border-l-2 border-primary/50 pl-4 py-1 space-y-2">
                <h4 className="font-anybody text-xs font-bold text-on-surface uppercase tracking-wider">3.3 Contaminación y Ruido Excesivo</h4>
                <ul className="list-disc list-inside text-xs text-outline space-y-1 pl-2">
                  <li>Uso de sistemas de sonido a niveles excesivamente altos que generen contaminación sónica perjudicial o molestias generalizadas en áreas comunes.</li>
                  <li>Durante la exposición, los niveles de ruido vehicular estarán sujetos a la normativa técnica establecida.</li>
                  <li>Emisión excesiva de humo o gases contaminantes de forma intencionada o por falta de mantenimiento vehicular que afecte la visibilidad o salud de los asistentes.</li>
                </ul>
              </div>

              {/* 3.4 */}
              <div className="border-l-2 border-primary/50 pl-4 py-1 space-y-2">
                <h4 className="font-anybody text-xs font-bold text-on-surface uppercase tracking-wider">3.4 Acciones Disruptivas</h4>
                <p className="text-xs text-outline pl-2">
                  Cualquier otra acción que, a juicio del Personal del Evento, se considere insegura, disruptiva, contraria al espíritu deportivo del Evento o que infrinja la normativa vigente.
                </p>
              </div>
            </div>
          </section>

          {/* Section 4 */}
          <section className="space-y-3">
            <div className="flex items-center gap-3">
              <span className="font-mono text-xs text-primary bg-primary/10 px-2 py-0.5 border border-primary/20">04</span>
              <h3 className="font-anybody text-base md:text-lg font-bold uppercase italic text-on-surface">Normas de Comportamiento para Asistentes</h3>
            </div>
            <ul className="pl-4 md:pl-14 list-disc text-sm text-on-surface-variant space-y-1.5">
              <li>No arrojar objetos al área de exposición o pistas.</li>
              <li>Respetar las indicaciones del Personal del Evento en todo momento.</li>
              <li><strong className="text-on-surface text-xs font-mono uppercase bg-error/10 text-error border border-error/20 px-2 py-0.5 rounded ml-1">Estrictamente prohibido</strong> consumir bebidas alcohólicas o sustancias ilícitas en el recinto.</li>
              <li>Mantener un comportamiento respetuoso con otros asistentes, participantes y el Personal del Evento.</li>
            </ul>
          </section>

          {/* Section 5 */}
          <section className="space-y-3">
            <div className="flex items-center gap-3">
              <span className="font-mono text-xs text-primary bg-primary/10 px-2 py-0.5 border border-primary/20">05</span>
              <h3 className="font-anybody text-base md:text-lg font-bold uppercase italic text-on-surface">Actividades Permitidas y Limitaciones Específicas</h3>
            </div>
            <p className="pl-0 md:pl-10 text-on-surface-variant text-sm text-justify">
              Fuera de los momentos de competición, las siguientes actividades están permitidas bajo estrictas limitaciones y siempre bajo la supervisión del Personal del Evento:
            </p>
            <ul className="pl-4 md:pl-14 list-disc text-sm text-on-surface-variant space-y-2">
              <li>
                <strong className="text-on-surface">5.1. Encendido de Motores:</strong> El encendido de motores para demostración debe realizarse de forma breve y controlada, sin generar aceleraciones excesivas, acelerones reiterados o humo.
              </li>
              <li>
                <strong className="text-on-surface">5.2. Apertura de Elementos del Vehículo:</strong> Se permite la apertura de puertas, capós y maleteros para exhibir el interior y motor, siempre y cuando no obstaculice el paso de personas o vehículos ni represente un riesgo de accidente.
              </li>
            </ul>
          </section>

          {/* Section 6 */}
          <section className="space-y-4">
            <div className="flex items-center gap-3">
              <span className="font-mono text-xs text-primary bg-primary/10 px-2 py-0.5 border border-primary/20">06</span>
              <h3 className="font-anybody text-base md:text-lg font-bold uppercase italic text-on-surface">Consecuencias por Incumplimiento</h3>
            </div>
            <p className="pl-0 md:pl-10 text-on-surface-variant text-sm text-justify">
              El incumplimiento de cualquiera de estos Términos resultará en la aplicación inmediata de las siguientes medidas, sin derecho a compensación alguna:
            </p>
            <div className="pl-0 md:pl-10 grid grid-cols-1 md:grid-cols-2 gap-4 text-xs">
              <div className="bg-surface-container-low border border-white/5 p-4 clip-corner-sm">
                <span className="text-primary font-bold font-mono block mb-1">6.1. ADVERTENCIA VERBAL</span>
                <span className="text-outline">En primera instancia, el Personal del Evento podrá emitir una advertencia verbal al infractor si la falta es menor y rectificable.</span>
              </div>
              <div className="bg-error/5 border border-error/20 p-4 clip-corner-sm">
                <span className="text-error font-bold font-mono block mb-1 flex items-center gap-1">
                  <span className="material-symbols-outlined text-[14px]">cancel</span> 6.2. EXPULSIÓN INMEDIATA
                </span>
                <span className="text-outline">En caso de reincidencia o de una infracción grave (a juicio del staff), el Participante o el Asistente serán expulsados inmediatamente, sin derecho a reembolso de entradas o inscripción. La decisión es inapelable.</span>
              </div>
              <div className="bg-surface-container-low border border-white/5 p-4 clip-corner-sm col-span-1 md:col-span-2">
                <span className="text-primary font-bold font-mono block mb-1">6.3. RESPONSABILIDAD CIVIL Y PENAL</span>
                <span className="text-outline">
                  El propietario/conductor del vehículo o el Asistente serán los únicos y exclusivos responsables de cualquier daño o perjuicio ocasionado a personas, bienes o instalaciones. Se exime de toda responsabilidad a <strong className="text-on-surface">TopSpeedVzla</strong>, sus organizadores, patrocinadores y personal. El infractor podrá enfrentar las acciones legales correspondientes.
                </span>
              </div>
              <div className="bg-surface-container-low border border-white/5 p-4 clip-corner-sm col-span-1 md:col-span-2">
                <span className="text-primary font-bold font-mono block mb-1">6.4. REPORTE A AUTORIDADES</span>
                <span className="text-outline">
                  En casos de infracciones graves que infrinjan leyes o reglamentos locales o nacionales, el Personal del Evento se reserva el derecho de reportar y entregar la situación a las autoridades competentes.
                </span>
              </div>
            </div>
          </section>

          {/* Sections 7, 8, 9, 10 */}
          <div className="pl-0 md:pl-10 space-y-6 text-sm">
            <div className="space-y-1">
              <h4 className="font-anybody text-xs font-bold text-on-surface uppercase tracking-wider">7. Responsabilidad del Propietario/Expositor</h4>
              <p className="text-xs text-outline text-justify">
                El propietario o expositor del vehículo es total y absolutamente responsable de todas las acciones realizadas con su vehículo dentro del Evento. Se compromete a acatar estrictamente todas las instrucciones y directrices del Personal del Evento en todo momento.
              </p>
            </div>

            <div className="space-y-1">
              <h4 className="font-anybody text-xs font-bold text-on-surface uppercase tracking-wider">8. Responsabilidad de los Asistentes</h4>
              <p className="text-xs text-outline text-justify">
                Todo asistente es responsable de su propia seguridad y de la de los menores bajo su cuidado. Debe permanecer atento a las indicaciones de seguridad y del Personal del Evento.
              </p>
            </div>

            <div className="space-y-1">
              <h4 className="font-anybody text-xs font-bold text-on-surface uppercase tracking-wider">9. Modificaciones de los Términos</h4>
              <p className="text-xs text-outline text-justify">
                Los organizadores de TopSpeedVzla se reservan el derecho de modificar estos Términos en cualquier momento, sin previo aviso. La participación o asistencia continua después de dichas modificaciones implica la aceptación tácita de los Términos actualizados.
              </p>
            </div>

            <div className="space-y-1">
              <h4 className="font-anybody text-xs font-bold text-on-surface uppercase tracking-wider text-primary">10. Aceptación y Consentimiento</h4>
              <p className="text-xs text-outline text-justify">
                Al ingresar y participar o asistir, usted reconoce haber leído, entendido y aceptado de manera libre y voluntaria todos y cada uno de los Términos y Condiciones aquí expuestos. Usted acepta que el incumplimiento resultará en la aplicación de las medidas disciplinarias y legales correspondientes, liberando de toda responsabilidad a los organizadores, patrocinadores, personal y asociados de TopSpeedVzla.
              </p>
            </div>
          </div>
        </div>

        {/* Footer with Acceptance Box */}
        <footer className="p-6 border-t border-white/5 bg-surface-container-lowest/90 backdrop-blur-md relative z-10">
          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="flex items-start gap-3">
              <div className="flex items-center h-5">
                <input
                  id="accept-terms"
                  type="checkbox"
                  checked={accepted}
                  onChange={(e) => setAccepted(e.target.checked)}
                  required
                  className="w-5 h-5 rounded border-outline-variant bg-transparent text-primary focus:ring-primary focus:ring-offset-background cursor-pointer"
                />
              </div>
              <label htmlFor="accept-terms" className="text-xs text-on-surface-variant font-mono uppercase tracking-wide cursor-pointer select-none">
                Confirmo que he leído detenidamente, comprendo y acepto de manera voluntaria las <span className="text-primary font-bold">Normas de Seguridad y Políticas de Comportamiento</span> de Top Speed.
              </label>
            </div>

            <div className="flex flex-col sm:flex-row gap-4 justify-end items-center">
              {scrollProgress < 90 && !accepted && (
                <span className="font-mono text-[9px] tracking-widest text-outline uppercase animate-pulse">
                  Desliza hasta el final para leer toda la política
                </span>
              )}
              
              <div className="flex gap-4 w-full sm:w-auto">
                {!isBlocking && (
                  <button
                    type="button"
                    onClick={onClose}
                    className="flex-1 sm:flex-none border border-outline-variant text-outline hover:text-on-surface font-mono text-xs uppercase px-6 py-4 clip-corner-sm transition-all"
                  >
                    Cerrar
                  </button>
                )}
                
                <button
                  type="submit"
                  disabled={!accepted}
                  className="flex-1 sm:flex-none bg-primary text-background font-anybody font-black italic uppercase text-xs py-4 px-8 flex items-center justify-center gap-2 shadow-glow-blue hover:shadow-glow-blue-lg active:scale-95 transition-all clip-corner-sm disabled:opacity-30 disabled:pointer-events-none disabled:shadow-none"
                >
                  Aceptar y Continuar
                  <span className="material-symbols-outlined text-sm">done_all</span>
                </button>
              </div>
            </div>
          </form>
        </footer>
      </div>
    </div>
  )
}
