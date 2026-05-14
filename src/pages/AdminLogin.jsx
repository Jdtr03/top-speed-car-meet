import { useNavigate } from 'react-router-dom'
import Navbar from '../components/Navbar'

export default function AdminLogin() {
  const navigate = useNavigate()

  const handleLogin = (e) => {
    e.preventDefault()
    // Simulated admin login
    navigate('/dashboard-admin')
  }

  return (
    <div className="min-h-screen bg-background text-on-surface font-grotesk flex flex-col relative overflow-hidden">
      <Navbar />
      
      {/* Background decoration */}
      <div className="fixed inset-0 z-0 bg-carbon opacity-10"></div>
      <div className="absolute inset-0 bg-gradient-to-tr from-black via-transparent to-primary/5 pointer-events-none"></div>

      <main className="relative z-10 flex-grow flex items-center justify-center p-4">
        <div className="w-full max-w-md">
          {/* Header */}
          <header className="text-center mb-12">
            <div className="inline-flex items-center justify-center p-2 mb-6 border-b-2 border-primary shadow-glow-blue">
              <span className="material-symbols-outlined text-primary text-4xl">terminal</span>
            </div>
            <h1 className="font-anybody text-3xl md:text-4xl font-black italic uppercase tracking-tight text-on-background leading-none">
              Panel de Control <span className="text-primary text-neon">TOP SPEED</span>
            </h1>
            <p className="font-mono text-[10px] text-outline mt-4 uppercase tracking-[0.3em] opacity-60">Authorized Personnel Only</p>
          </header>

          {/* Login Container */}
          <section className="bg-surface-container-lowest p-8 md:p-12 border border-white/5 shadow-2xl relative group overflow-hidden">
            <div className="absolute top-0 left-0 w-1 h-full bg-primary opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
            
            <form onSubmit={handleLogin} className="space-y-8">
              <div className="space-y-2 group/input">
                <label className="font-mono text-[10px] text-primary uppercase tracking-widest block" htmlFor="username">Usuario</label>
                <div className="relative border-b border-outline-variant group-focus-within/input:border-primary transition-all">
                  <input 
                    className="w-full bg-transparent border-0 py-4 px-0 font-anybody italic text-lg text-on-surface focus:ring-0 placeholder:text-surface-variant/40 outline-none" 
                    id="username" 
                    name="username" 
                    placeholder="ADMIN_USERNAME" 
                    type="text"
                    required
                  />
                  <span className="absolute right-0 top-1/2 -translate-y-1/2 material-symbols-outlined text-outline-variant text-sm group-focus-within/input:text-primary transition-colors">person</span>
                </div>
              </div>

              <div className="space-y-2 group/input">
                <label className="font-mono text-[10px] text-primary uppercase tracking-widest block" htmlFor="password">Contraseña</label>
                <div className="relative border-b border-outline-variant group-focus-within/input:border-primary transition-all">
                  <input 
                    className="w-full bg-transparent border-0 py-4 px-0 font-anybody italic text-lg text-on-surface focus:ring-0 placeholder:text-surface-variant/40 outline-none" 
                    id="password" 
                    name="password" 
                    placeholder="••••••••" 
                    type="password"
                    required
                  />
                  <span className="absolute right-0 top-1/2 -translate-y-1/2 material-symbols-outlined text-outline-variant text-sm group-focus-within/input:text-primary transition-colors">lock</span>
                </div>
              </div>

              <div className="pt-6">
                <button 
                  className="w-full bg-primary text-background font-anybody font-black italic text-lg py-4 flex items-center justify-center gap-3 shadow-glow-blue hover:shadow-glow-blue-lg active:scale-95 transition-all clip-corner" 
                  type="submit"
                >
                  ACCESO ADMINISTRATIVO
                  <span className="material-symbols-outlined">double_arrow</span>
                </button>
              </div>

              <div className="flex items-center justify-between font-mono text-[9px] pt-4 uppercase tracking-widest opacity-60">
                <a className="text-outline hover:text-primary transition-colors" href="#">¿Olvidó su clave?</a>
                <span className="text-surface-variant">SYS_V2.4.0</span>
              </div>
            </form>
          </section>

          <footer className="mt-12 flex flex-col items-center gap-6">
            <div className="h-[1px] w-24 bg-outline-variant/30"></div>
            <div className="grid grid-cols-3 gap-8 w-full">
              <div className="flex flex-col items-center gap-2 opacity-30">
                <span className="material-symbols-outlined text-outline-variant">verified_user</span>
                <p className="font-mono text-[8px] text-outline text-center uppercase tracking-widest">Encrypted</p>
              </div>
              <div className="flex flex-col items-center gap-2 opacity-30">
                <span className="material-symbols-outlined text-outline-variant">speed</span>
                <p className="font-mono text-[8px] text-outline text-center uppercase tracking-widest">Optimized</p>
              </div>
              <div className="flex flex-col items-center gap-2 opacity-30">
                <span className="material-symbols-outlined text-outline-variant">monitoring</span>
                <p className="font-mono text-[8px] text-outline text-center uppercase tracking-widest">Real-time</p>
              </div>
            </div>
          </footer>
        </div>

        {/* Floating Car Decoration */}
        <div className="absolute top-1/2 right-0 -translate-y-1/2 hidden lg:block opacity-10 translate-x-24 rotate-12">
          <img 
            className="w-[800px] grayscale" 
            src="https://lh3.googleusercontent.com/aida-public/AB6AXuDjk9rEdvXXb9mEmdJCdvgffaZY-CSgjyXzhWN92jYukmqNLLe6Zo0HtNL0-f5W43ndgQeUe4-neWJlap6AjmW3m9XUiC08vHXAGQKWV0FwH72Kf67gnyegX7plGaYxRZIeG4e1_g3l-ueKVWjb3CPHyNmileuGopNhas07XjGyRROdanm_VIM737wc-6zOFgcXRxvDZCl5jjcsPfip0BIip-Hm1ePPmJxCiNPj24-E_5CyVGkltan-JrvDJ9eudfKO2AEO8MzfQPs" 
            alt="Sports car"
          />
        </div>
      </main>

      <div className="fixed bottom-0 left-0 w-full overflow-hidden pointer-events-none opacity-20 h-64 -z-10">
        <div className="absolute bottom-0 left-1/2 -translate-x-1/2 translate-y-1/2 w-[1200px] h-[600px] bg-primary/20 blur-[120px] rounded-full"></div>
      </div>
    </div>
  )
}
