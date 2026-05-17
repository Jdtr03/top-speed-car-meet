import Navbar from '../components/Navbar'
import Footer from '../components/Footer'

export default function BehaviorPolicyPage() {
  return (
    <div className="min-h-screen bg-background text-on-surface font-grotesk flex flex-col relative overflow-hidden">
      <Navbar />

      {/* Carbon fiber grid overlay */}
      <div className="absolute inset-0 bg-carbon opacity-[0.03] pointer-events-none z-0" />
      
      {/* Decorative gradient glowing backgrounds */}
      <div className="absolute top-1/4 left-0 w-[500px] h-[500px] bg-primary/5 blur-[150px] rounded-full pointer-events-none -z-10 animate-float" />
      <div className="absolute bottom-1/4 right-0 w-[400px] h-[400px] bg-primary/5 blur-[120px] rounded-full pointer-events-none -z-10" />

      {/* Main Content */}
      <main className="flex-grow pt-32 pb-24 px-4 md:px-8 max-w-5xl mx-auto w-full relative z-10">
        
        {/* Page Header */}
        <header className="text-center mb-16">
          <div className="inline-flex items-center justify-center p-2 mb-4 border-b-2 border-primary shadow-glow-blue">
            <span className="material-symbols-outlined text-primary text-3xl">gavel</span>
          </div>
          <span className="font-mono text-[10px] text-primary uppercase tracking-[0.3em] block mb-2">Top Speed Venezuela</span>
          <h1 className="font-anybody text-3xl md:text-5xl font-black italic uppercase tracking-tight text-on-background leading-none">
            Términos y Políticas de <span className="text-primary text-neon">Comportamiento</span>
          </h1>
          <div className="h-1 w-20 bg-primary mx-auto mt-6 shadow-glow-blue"></div>
          <p className="font-grotesk text-sm text-outline uppercase tracking-widest mt-4 max-w-xl mx-auto leading-relaxed">
            Reglamento oficial para garantizar la seguridad, el orden y la sana convivencia en el recinto del evento.
          </p>
        </header>

        {/* Content Box */}
        <div className="bg-surface-container-lowest border border-white/5 p-6 md:p-12 shadow-2xl space-y-12 relative overflow-hidden">
          
          {/* Objective Banner */}
          <div className="bg-primary/5 border border-primary/20 p-6 clip-corner-sm flex items-start gap-4">
            <span className="material-symbols-outlined text-primary text-3xl shrink-0">info</span>
            <div>
              <h3 className="font-anybody italic font-bold uppercase text-sm text-primary mb-2 tracking-wider">
                1. Objetivo y Alcance
              </h3>
              <p className="text-sm text-on-surface-variant text-justify leading-relaxed">
                El objetivo primordial de estos Términos es garantizar la máxima seguridad de todos los asistentes, participantes, personal del Evento y las instalaciones, así como mantener el orden público y la sana convivencia durante el desarrollo del Evento. Estos Términos se aplican a la totalidad del recinto del Evento y son de estricto cumplimiento para todos los vehículos participantes y sus respectivos propietarios, conductores, equipos de apoyo y para cada asistente. La participación y/o asistencia al Evento implica la aceptación total, incondicional e irrevocable de estos Términos.
              </p>
            </div>
          </div>

          {/* Definitions Section */}
          <section className="space-y-4">
            <div className="flex items-center gap-3">
              <span className="font-mono text-xs text-primary bg-primary/10 px-2 py-0.5 border border-primary/20">02</span>
              <h3 className="font-anybody text-lg font-bold uppercase italic text-on-surface">Definiciones Clave</h3>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 text-sm">
              <div className="bg-surface-container-low border border-white/5 p-5 clip-corner-sm">
                <span className="text-primary font-bold font-mono block mb-2 tracking-wider">PARTICIPANTE</span>
                <p className="text-outline text-xs">Cualquier persona que, como propietario o expositor, inscribe un vehículo para exhibir dentro del Evento.</p>
              </div>
              <div className="bg-surface-container-low border border-white/5 p-5 clip-corner-sm">
                <span className="text-primary font-bold font-mono block mb-2 tracking-wider">ASISTENTE</span>
                <p className="text-outline text-xs">Cualquier persona que ingresa al recinto del Evento como espectador o visitante.</p>
              </div>
              <div className="bg-surface-container-low border border-white/5 p-5 clip-corner-sm">
                <span className="text-primary font-bold font-mono block mb-2 tracking-wider">PERSONAL DEL EVENTO</span>
                <p className="text-outline text-xs">Incluye a organizadores, staff, seguridad, personal técnico, paramédicos y cualquier persona debidamente identificada que trabaje en la producción y desarrollo del Evento.</p>
              </div>
              <div className="bg-surface-container-low border border-white/5 p-5 clip-corner-sm">
                <span className="text-primary font-bold font-mono block mb-2 tracking-wider">RECINTO DEL EVENTO</span>
                <p className="text-outline text-xs">Comprende todas las áreas delimitadas para la realización del Evento, incluyendo estacionamientos, áreas de exhibición, áreas comunes y todas las instalaciones adyacentes.</p>
              </div>
            </div>
          </section>

          {/* Safety rules and prohibitions */}
          <section className="space-y-6">
            <div className="flex items-center gap-3">
              <span className="font-mono text-xs text-primary bg-primary/10 px-2 py-0.5 border border-primary/20">03</span>
              <h3 className="font-anybody text-lg font-bold uppercase italic text-on-surface">Normas de Seguridad Obligatorias y Prohibiciones Estrictas</h3>
            </div>
            <p className="text-on-surface-variant text-sm text-justify leading-relaxed">
              La seguridad es nuestra prioridad número uno. Se prohíbe estrictamente a todos los participantes la realización de cualquier maniobra o acción que ponga en riesgo la integridad física de personas, vehículos o las instalaciones, fuera de las áreas y momentos designados.
            </p>

            <div className="space-y-6 md:pl-6">
              {/* 3.1 */}
              <div className="bg-surface-container-low/50 border border-white/5 p-5 clip-corner-sm space-y-3">
                <h4 className="font-anybody text-sm font-bold text-on-surface uppercase tracking-wider flex items-center gap-2">
                  <span className="material-symbols-outlined text-primary text-lg">verified_user</span>
                  3.1 Pruebas Obligatorias y Seguridad del Vehículo
                </h4>
                <ul className="list-disc list-inside text-xs text-outline space-y-2 pl-2 text-justify">
                  <li><strong className="text-on-surface">Inspección del vehículo:</strong> Durante las prácticas, el Personal del Evento inspeccionará los vehículos para verificar sus condiciones y que este si sea el vehículo inscrito.</li>
                  <li><strong className="text-on-surface">Extintor obligatorio:</strong> Por motivos de seguridad, todo vehículo participante debe llevar un extintor de incendios vigente y operativo.</li>
                </ul>
              </div>

              {/* 3.2 */}
              <div className="bg-error/5 border border-error/20 p-5 clip-corner-sm space-y-3">
                <h4 className="font-anybody text-sm font-bold text-error uppercase tracking-wider flex items-center gap-2">
                  <span className="material-symbols-outlined text-error text-lg">warning</span>
                  3.2 Maniobras Peligrosas (PROHIBICIONES ESTRICTAS)
                </h4>
                <ul className="list-disc list-inside text-xs text-outline space-y-2 pl-2 text-justify">
                  <li><strong className="text-on-surface">Derrapes (drifting), "donuts", trompos</strong> o cualquier maniobra que implique la pérdida intencionada de tracción en áreas no designadas para competición.</li>
                  <li><strong className="text-on-surface">Quema de cauchos (burnouts)</strong>; la inscripción del vehículo es únicamente para exposición.</li>
                  <li><strong className="text-on-surface">Movilidad imprudente</strong> dentro del área de exposición, parqueos o cualquier área común del recinto.</li>
                </ul>
              </div>

              {/* 3.3 */}
              <div className="bg-surface-container-low/50 border border-white/5 p-5 clip-corner-sm space-y-3">
                <h4 className="font-anybody text-sm font-bold text-on-surface uppercase tracking-wider flex items-center gap-2">
                  <span className="material-symbols-outlined text-primary text-lg">volume_up</span>
                  3.3 Contaminación y Ruido Excesivo
                </h4>
                <ul className="list-disc list-inside text-xs text-outline space-y-2 pl-2 text-justify">
                  <li>Uso de sistemas de sonido a niveles excesivamente altos o que generen contaminación sónica perjudicial o molestias generalizadas en áreas comunes.</li>
                  <li>Durante la exposición, los niveles de ruido vehicular estarán sujetos a la normativa técnica establecida.</li>
                  <li>Emisión excesiva de humo o gases contaminantes de forma intencionada o por falta de mantenimiento vehicular que afecte la visibilidad o salud de los asistentes.</li>
                </ul>
              </div>

              {/* 3.4 */}
              <div className="bg-surface-container-low/50 border border-white/5 p-5 clip-corner-sm space-y-3">
                <h4 className="font-anybody text-sm font-bold text-on-surface uppercase tracking-wider flex items-center gap-2">
                  <span className="material-symbols-outlined text-primary text-lg">gpp_maybe</span>
                  3.4 Acciones Disruptivas
                </h4>
                <p className="text-xs text-outline pl-2 text-justify">
                  Cualquier otra acción que, a juicio del Personal del Evento, se considere insegura, disruptiva, contraria al espíritu deportivo del Evento o que infrinja la normativa vigente.
                </p>
              </div>
            </div>
          </section>

          {/* Assistants rules */}
          <section className="space-y-4">
            <div className="flex items-center gap-3">
              <span className="font-mono text-xs text-primary bg-primary/10 px-2 py-0.5 border border-primary/20">04</span>
              <h3 className="font-anybody text-lg font-bold uppercase italic text-on-surface">Normas de Comportamiento para Asistentes</h3>
            </div>
            <div className="bg-surface-container-low border border-white/5 p-6 clip-corner-sm">
              <ul className="list-disc text-sm text-on-surface-variant space-y-3 pl-4 text-justify">
                <li>No arrojar objetos al área de exposición.</li>
                <li>Respetar las indicaciones del Personal del Evento en todo momento.</li>
                <li><strong className="text-error font-mono uppercase bg-error/10 border border-error/20 px-2 py-0.5 rounded">Queda estrictamente prohibido</strong> consumir bebidas alcohólicas o sustancias ilícitas dentro del recinto del evento.</li>
                <li>Mantener un comportamiento respetuoso con otros asistentes, participantes y el Personal del Evento.</li>
              </ul>
            </div>
          </section>

          {/* Permitted Activities */}
          <section className="space-y-4">
            <div className="flex items-center gap-3">
              <span className="font-mono text-xs text-primary bg-primary/10 px-2 py-0.5 border border-primary/20">05</span>
              <h3 className="font-anybody text-lg font-bold uppercase italic text-on-surface">Actividades Permitidas y Limitaciones</h3>
            </div>
            <p className="text-on-surface-variant text-sm text-justify leading-relaxed">
              Fuera de los momentos de competición, las siguientes actividades están permitidas bajo estrictas limitaciones y siempre bajo la supervisión del Personal del Evento:
            </p>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="border border-white/5 bg-surface-container-low p-6 clip-corner-sm space-y-2">
                <span className="font-anybody text-xs font-bold text-primary uppercase tracking-widest block">5.1. ENCENDIDO DE MOTORES</span>
                <p className="text-xs text-outline text-justify">
                  El encendido de motores para demostración debe realizarse de forma breve y controlada, sin generar aceleraciones excesivas o humo.
                </p>
              </div>
              <div className="border border-white/5 bg-surface-container-low p-6 clip-corner-sm space-y-2">
                <span className="font-anybody text-xs font-bold text-primary uppercase tracking-widest block">5.2. APERTURA DE ELEMENTOS DEL VEHÍCULO</span>
                <p className="text-xs text-outline text-justify">
                  Se permite la apertura de puertas, capós y maleteros para exhibir el interior del vehículo, siempre y cuando no obstaculice el paso de personas o vehículos ni represente un riesgo.
                </p>
              </div>
            </div>
          </section>

          {/* Consequences */}
          <section className="space-y-6">
            <div className="flex items-center gap-3">
              <span className="font-mono text-xs text-primary bg-primary/10 px-2 py-0.5 border border-primary/20">06</span>
              <h3 className="font-anybody text-lg font-bold uppercase italic text-on-surface">Consecuencias por Incumplimiento</h3>
            </div>
            <p className="text-on-surface-variant text-sm text-justify leading-relaxed">
              El incumplimiento de cualquiera de estos Términos resultará en la aplicación inmediata de las siguientes medidas, sin derecho a compensación alguna:
            </p>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 text-sm">
              <div className="bg-surface-container-low border border-white/5 p-5 clip-corner-sm">
                <span className="text-primary font-bold font-mono block mb-2 tracking-wider">6.1. ADVERTENCIA VERBAL</span>
                <p className="text-outline text-xs text-justify">En primera instancia, el Personal del Evento podrá emitir una advertencia verbal al infractor.</p>
              </div>
              <div className="bg-error/5 border border-error/20 p-5 clip-corner-sm">
                <span className="text-error font-bold font-mono block mb-2 tracking-wider flex items-center gap-1">
                  <span className="material-symbols-outlined text-[16px]">cancel</span>
                  6.2. EXPULSIÓN INMEDIATA
                </span>
                <p className="text-outline text-xs text-justify">En caso de reincidencia o de una infracción grave (a juicio del Personal del Evento), el Participante o el Asistente serán expulsados inmediatamente del recinto del Evento, sin derecho a reembolso de la entrada, tarifa de participación o cualquier otro gasto asociado. La decisión de expulsión es inapelable.</p>
              </div>
              <div className="bg-surface-container-low border border-white/5 p-5 clip-corner-sm col-span-1 md:col-span-2">
                <span className="text-primary font-bold font-mono block mb-2 tracking-wider">6.3. RESPONSABILIDAD CIVIL Y PENAL</span>
                <p className="text-outline text-xs text-justify">
                  El propietario/conductor del vehículo o el Asistente serán los únicos y exclusivos responsables de cualquier daño o perjuicio ocasionado a personas, bienes o instalaciones como resultado directo o indirecto de su incumplimiento de estos Términos o de cualquier acto negligente o doloso. Se exime de toda responsabilidad a TopSpeedVzla, sus organizadores, patrocinadores y personal. El infractor podrá enfrentar acciones legales correspondientes.
                </p>
              </div>
              <div className="bg-surface-container-low border border-white/5 p-5 clip-corner-sm col-span-1 md:col-span-2">
                <span className="text-primary font-bold font-mono block mb-2 tracking-wider">6.4. REPORTE A AUTORIDADES</span>
                <p className="text-outline text-xs text-justify">En casos de infracciones graves que infrinjan leyes o reglamentos locales o nacionales, el Personal del Evento se reserva el derecho de reportar la situación a las autoridades competentes.</p>
              </div>
            </div>
          </section>

          {/* Responsibilities */}
          <section className="grid grid-cols-1 md:grid-cols-2 gap-8 text-sm pt-4 border-t border-white/5">
            <div className="space-y-2">
              <h4 className="font-anybody text-xs font-bold text-on-surface uppercase tracking-wider">7. Responsabilidad del Propietario/expositor del Vehículo</h4>
              <p className="text-xs text-outline text-justify leading-relaxed">
                El propietario o expositor del vehículo es total y absolutamente responsable de todas las acciones realizadas con su vehículo dentro del Evento. Se compromete a acatar estrictamente todas las instrucciones y directrices del Personal del Evento en todo momento.
              </p>
            </div>
            <div className="space-y-2">
              <h4 className="font-anybody text-xs font-bold text-on-surface uppercase tracking-wider">8. Responsabilidad de los Asistentes</h4>
              <p className="text-xs text-outline text-justify leading-relaxed">
                Todo asistente es responsable de su propia seguridad y de la de los menores bajo su cuidado. Debe permanecer atento a las indicaciones del Personal del Evento.
              </p>
            </div>
          </section>

          {/* Modification & Final accept */}
          <section className="space-y-6 pt-6 border-t border-white/5 text-xs text-outline text-justify">
            <div className="space-y-2">
              <h4 className="font-anybody text-[10px] font-bold text-on-surface uppercase tracking-wider">9. Modificaciones de los Términos</h4>
              <p className="leading-relaxed">
                Los organizadores de TopSpeedVzla se reservan el derecho de modificar estos Términos en cualquier momento, sin previo aviso. La participación o asistencia continua después de dichas modificaciones implica la aceptación tácita de los Términos actualizados.
              </p>
            </div>
            <div className="bg-primary/5 border border-primary/20 p-5 clip-corner-sm space-y-2">
              <h4 className="font-anybody text-xs font-bold text-primary uppercase tracking-widest">10. Aceptación y Consentimiento Final</h4>
              <p className="text-on-surface-variant leading-relaxed">
                Al ingresar y participar o asistir, usted reconoce haber leído, entendido y aceptado de manera libre y voluntaria todos y cada uno de los Términos y Condiciones aquí expuestos. Usted acepta que el incumplimiento resultará en la aplicación de las medidas disciplinarias y legales correspondientes, liberando de toda responsabilidad a los organizadores, patrocinadores, personal y asociados de TopSpeedVzla.
              </p>
            </div>
          </section>

        </div>
      </main>

      <Footer />
    </div>
  )
}
