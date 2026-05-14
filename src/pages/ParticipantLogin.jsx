import { useNavigate, Link } from 'react-router-dom'
import Navbar from '../components/Navbar'

export default function ParticipantLogin() {
  const navigate = useNavigate()

  const handleLogin = (e) => {
    e.preventDefault()
    // Simulated login
    navigate('/dashboard-user')
  }

  return (
    <div className="min-h-screen bg-background text-on-surface font-grotesk flex flex-col relative overflow-hidden">
      <Navbar />
      
      {/* Background Hero Visual */}
      <div className="fixed inset-0 z-0">
        <img 
          className="w-full h-full object-cover opacity-40 mix-blend-overlay" 
          src="https://lh3.googleusercontent.com/aida-public/AB6AXuCpRQE7vlaLuOtQOfEH4WqAqQ31Msu37nPhuYInmAspRzbEFzo4zdYCBEaY1qD_edlV2Ln3Tqg6CVW4nHal3J46WBjGSfB3h5R3tnwAJvtG_ZOfYqLooOB6PgsUAwb2zt_hu43F_niEJYEBRQIY48Mw6pR8JAABVCN007eyvOd0JfJ1IH2eu3hyrnHS6NSv0-xnsihuFkO2bgrK1ij3mKBgijnfNl72ogHiPlzrKmNss4QZEmevwnQ-AdM15lxswNStcIoqzlXeUjQ"
          alt="Sports car background"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-background via-transparent to-background/60"></div>
      </div>

      {/* Carbon Fiber Pattern Overlay */}
      <div className="fixed inset-0 z-0 opacity-20 pointer-events-none bg-carbon"></div>

      <main className="relative z-10 flex-grow flex items-center justify-center p-4">
        <div className="w-full max-w-md">
          {/* Brand Identity */}
          <div className="mb-12 text-center">
            <h2 className="font-anybody text-2xl font-black italic text-primary tracking-tighter mb-2 uppercase">TOP SPEED</h2>
            <div className="h-1 w-12 bg-primary mx-auto shadow-glow-blue"></div>
          </div>

          {/* Login Container */}
          <div className="bg-surface-container-lowest p-8 md:p-12 relative border border-white/5 shadow-2xl backdrop-blur-sm">
            {/* Title Section */}
            <div className="mb-10 text-left">
              <h1 className="font-anybody text-3xl md:text-4xl font-black italic uppercase tracking-tighter text-on-surface leading-none">
                Acceso <span className="text-primary text-neon">Participante</span>
              </h1>
              <p className="font-mono text-[10px] text-outline mt-2 uppercase tracking-widest opacity-70">Inicia sesión para gestionar tus vehículos</p>
            </div>

            {/* Login Form */}
            <form onSubmit={handleLogin} className="space-y-8">
              {/* Input Group: Cédula */}
              <div className="space-y-2 group">
                <label className="font-mono text-[10px] text-outline group-focus-within:text-primary transition-colors uppercase tracking-widest" htmlFor="cedula">
                  Cédula
                </label>
                <div className="relative border-b border-outline-variant group-focus-within:border-primary transition-all">
                  <input 
                    className="w-full bg-transparent border-0 focus:ring-0 text-on-surface font-anybody italic text-xl py-3 px-0 placeholder:text-surface-variant/40 outline-none" 
                    id="cedula" 
                    name="cedula" 
                    placeholder="000-0000000-0" 
                    type="text"
                    required
                  />
                  <div className="absolute right-0 bottom-3">
                    <span className="material-symbols-outlined text-outline group-focus-within:text-primary transition-colors">badge</span>
                  </div>
                </div>
              </div>

              {/* Input Group: Teléfono */}
              <div className="space-y-2 group">
                <label className="font-mono text-[10px] text-outline group-focus-within:text-primary transition-colors uppercase tracking-widest" htmlFor="phone">
                  Número de Teléfono
                </label>
                <div className="relative border-b border-outline-variant group-focus-within:border-primary transition-all">
                  <input 
                    className="w-full bg-transparent border-0 focus:ring-0 text-on-surface font-anybody italic text-xl py-3 px-0 placeholder:text-surface-variant/40 outline-none" 
                    id="phone" 
                    name="phone" 
                    placeholder="+1 000 000 0000" 
                    type="tel"
                    required
                  />
                  <div className="absolute right-0 bottom-3">
                    <span className="material-symbols-outlined text-outline group-focus-within:text-primary transition-colors">smartphone</span>
                  </div>
                </div>
              </div>

              {/* Primary Action */}
              <div className="pt-4">
                <button 
                  className="w-full bg-primary text-background font-anybody font-black italic py-5 px-8 flex justify-between items-center group transition-all shadow-glow-blue hover:shadow-glow-blue-lg active:scale-95 clip-corner" 
                  type="submit"
                >
                  <span>INICIAR SESIÓN</span>
                  <span className="material-symbols-outlined transform group-hover:translate-x-1 transition-transform">arrow_forward</span>
                </button>
              </div>
            </form>

            {/* Secondary Actions */}
            <div className="mt-12 flex flex-col items-center space-y-4">
              <p className="font-mono text-[10px] text-outline uppercase tracking-widest">¿Aún no eres parte de la expo?</p>
              <Link 
                to="/register"
                className="font-mono text-xs text-on-surface border border-outline-variant hover:border-primary hover:text-primary transition-all px-8 py-4 w-full text-center uppercase italic tracking-[0.2em] bg-surface-container-high/30 clip-corner"
              >
                Registrarse
              </Link>
            </div>

            {/* Decorative Element */}
            <div className="absolute top-0 right-0 p-2 opacity-5">
              <span className="material-symbols-outlined text-6xl">speed</span>
            </div>
          </div>

          {/* Technical Metadata */}
          <div className="mt-8 flex items-center justify-center space-x-4 opacity-30">
            <div className="flex items-center space-x-2">
              <span className="h-1.5 w-1.5 rounded-full bg-primary animate-pulse"></span>
              <span className="font-mono text-[9px] text-on-surface uppercase tracking-tighter">System: Stable</span>
            </div>
            <span className="text-outline">/</span>
            <span className="font-mono text-[9px] text-on-surface uppercase tracking-tighter">v2.4.0-PRO</span>
          </div>
        </div>
      </main>

      {/* Visual Accents: Atmospheric Glows */}
      <div className="fixed bottom-0 right-0 w-[500px] h-[500px] bg-primary/10 rounded-full blur-[120px] -z-10 pointer-events-none"></div>
      <div className="fixed top-0 left-0 w-[300px] h-[300px] bg-primary/5 rounded-full blur-[80px] -z-10 pointer-events-none"></div>
    </div>
  )
}
