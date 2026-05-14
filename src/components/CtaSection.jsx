import { Link } from 'react-router-dom'

export default function CtaSection() {
  return (
    <section className="relative py-section-gap px-4 flex flex-col items-center justify-center overflow-hidden">
      {/* Background tint */}
      <div className="absolute inset-0 bg-primary/5 z-0" />
      {/* Top separator line */}
      <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-primary/50 to-transparent" />
      {/* Bottom separator line */}
      <div className="absolute bottom-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-primary/30 to-transparent" />

      <div className="relative z-10 text-center max-w-2xl mx-auto">
        <h2 className="font-anybody font-black italic uppercase
          text-headline-lg-mobile md:text-headline-lg mb-8">
          Listo para presenciar lo {' '}
          <span className="text-primary text-neon">Extremo?</span>
        </h2>

        <div className="flex flex-col md:flex-row gap-6 justify-center">
          {/* Primary CTA */}
          <Link
            to="/login-participant"
            className="bg-primary text-background font-mono text-label-sm font-black italic uppercase
              py-5 px-10 clip-corner
              hover:scale-105 active:scale-95 transition-all duration-200
              shadow-glow-blue hover:shadow-glow-blue-lg"
          >
            INICIO DE SESIÓN
          </Link>

          {/* Ghost CTA */}
          <a
            href="mailto:topspeedvenezuela@gmail.com"
            className="border border-on-background text-on-background font-mono text-label-sm font-black italic uppercase
              py-5 px-10 clip-corner
              hover:bg-on-background hover:text-background transition-all duration-200"
          >
            Contactar atencion al cliente
          </a>
        </div>
      </div>
    </section>
  )
}
