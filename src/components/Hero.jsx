import { Link } from 'react-router-dom'

export default function Hero() {
  return (
    <section
      id="hero"
      className="relative min-h-screen flex flex-col items-center justify-center pt-20 pb-24 px-4 overflow-hidden"
    >
      {/* Glow background */}
      <div className="absolute inset-0 bg-gradient-to-b from-primary/5 via-transparent to-transparent z-0" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-primary/5 blur-[120px] rounded-full pointer-events-none" />

      <div className="relative z-10 text-center max-w-5xl mx-auto w-full">
        {/* Eyebrow */}
        <p className="font-mono text-label-sm text-primary tracking-[0.5em] mb-4 animate-pulse">
          TOP SPEED VENEZUELA PRESENTS
        </p>

        {/* Main title */}
        <h1 className="font-anybody font-black italic uppercase leading-none mb-4
          text-[64px] md:text-[96px] lg:text-display-xl tracking-tighter">
          EXPO{' '}
          <span className="text-primary text-neon drop-shadow-[0_0_15px_rgba(173,199,255,0.6)]">SHOW</span>
        </h1>

        {/* Hero Car Image */}
        <div className="relative w-full max-w-sm mx-auto my-8 group">
          <div className="absolute -inset-10 bg-primary/10 blur-[100px] rounded-full pointer-events-none" />
          <img
            src="../src/img/portada.jpg"
            alt="Blue Skyline R34 - Expo Show Hero Car"
            className="relative z-10 w-full object-contain drop-shadow-hero
              group-hover:scale-[1.05] transition-transform duration-700 animate-float"
          />
        </div>

        {/* Date + Location */}
        <div className="flex flex-col md:flex-row items-center justify-center gap-8 md:gap-16 mt-8">
          <div className="text-center">
            <p className="font-mono text-label-sm text-on-surface-variant uppercase tracking-widest mb-1">Día</p>
            <p className="font-anybody text-headline-md font-bold italic text-primary text-neon">
              11 – 12 DE JULIO
            </p>
          </div>
          <div className="h-10 w-px bg-outline-variant hidden md:block" />
          <div className="text-center">
            <p className="font-mono text-label-sm text-on-surface-variant uppercase tracking-widest mb-1">Localidad</p>
            <p className="font-anybody text-headline-md font-bold italic uppercase">
              Poliedro de Caracas
            </p>
          </div>
        </div>

        {/* CTA */}
        <div className="pt-12 space-y-4">
          <Link
            to="/login-participant"
            className="inline-block bg-primary text-background font-mono text-label-sm font-black italic uppercase
              py-4 px-12 clip-corner
              hover:scale-105 active:scale-95 transition-all duration-200
              shadow-glow-blue hover:shadow-glow-blue-lg"
          >
            Inscribe tu Auto
          </Link>
          <p className="font-mono text-label-sm text-on-surface-variant mt-6">
            ENTRADAS A LA VENTA EN{' '}
            <a
              href="https://maketicket.online/evento.html?id=top-speed-2026"
              target="_blank"
              rel="noopener noreferrer"
              className="text-primary hover:underline font-bold transition-all"
            >
              maketiket.com.ve
            </a>
          </p>
        </div>
      </div>
    </section>
  )
}
