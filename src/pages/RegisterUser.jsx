import { useNavigate } from 'react-router-dom'
import Navbar from '../components/Navbar'
import Footer from '../components/Footer'

export default function RegisterUser() {
  const navigate = useNavigate()

  const handleNext = (e) => {
    e.preventDefault()
    // Here we would normally handle form submission
    navigate('/login-participant')
  }

  return (
    <div className="min-h-screen flex flex-col bg-background">
      <Navbar />
      <main className="flex-grow flex items-center justify-center py-24 px-4 relative overflow-hidden">
        {/* Carbon texture overlay from index.css logic */}
        <div className="absolute inset-0 opacity-[0.03] pointer-events-none bg-carbon z-0" />

        <div className="w-full max-w-xl relative z-10 mt-12">
          {/* Progress Header */}
          <div className="mb-10 flex flex-col items-center">
            <div className="flex gap-2 mb-6">
              <div className="h-1.5 w-16 bg-primary rounded-full shadow-[0_0_10px_rgba(173,199,255,0.4)]" />
              <div className="h-1.5 w-16 bg-surface-container-highest rounded-full" />
              <div className="h-1.5 w-16 bg-surface-container-highest rounded-full" />
            </div>
            <h1 className="font-anybody font-black italic text-4xl md:text-5xl text-center uppercase tracking-tighter leading-none mb-4">
              Registro de <span className="text-primary text-neon">Participante</span>
            </h1>
            <p className="font-grotesk text-body-md text-on-surface-variant text-center max-w-sm">
              Inicia tu proceso de inscripción para el evento automotriz más grande del país.
            </p>
          </div>

          {/* Form Container */}
          <div className="bg-surface-container-lowest border border-white/5 p-8 md:p-12 relative overflow-hidden shadow-2xl">
            {/* Metallic Sweep */}
            <div className="absolute inset-0 bg-gradient-to-tr from-transparent via-white/5 to-transparent pointer-events-none" />

            <form onSubmit={handleNext} className="space-y-8 relative z-10">
              {/* Full Name */}
              <div className="space-y-2 group">
                <label className="font-mono text-[10px] tracking-widest uppercase text-on-surface-variant group-focus-within:text-primary transition-colors" htmlFor="name">
                  Nombre
                </label>
                <input
                  className="w-full bg-transparent border-b-2 border-outline-variant focus:border-primary focus:ring-0 text-on-surface font-grotesk py-3 px-0 placeholder:text-on-surface-variant/30 transition-all outline-none"
                  id="name"
                  placeholdez="JUAN DAVID"
                  type="text"
                  required
                />
              </div>

              <div className="space-y-2 group">
                <label className="font-mono text-[10px] tracking-widest uppercase text-on-surface-variant group-focus-within:text-primary transition-colors" htmlFor="name">
                  Apellido
                </label>
                <input
                  className="w-full bg-transparent border-b-2 border-outline-variant focus:border-primary focus:ring-0 text-on-surface font-grotesk py-3 px-0 placeholder:text-on-surface-variant/30 transition-all outline-none"
                  id="name"
                  placeholder="GONZALES MELO"
                  type="text"
                  required
                />
              </div>

              {/* Email */}
              <div className="space-y-2 group">
                <label className="font-mono text-[10px] tracking-widest uppercase text-on-surface-variant group-focus-within:text-primary transition-colors" htmlFor="email">
                  Email
                </label>
                <input
                  className="w-full bg-transparent border-b-2 border-outline-variant focus:border-primary focus:ring-0 text-on-surface font-grotesk py-3 px-0 placeholder:text-on-surface-variant/30 transition-all outline-none"
                  id="email"
                  placeholder="JUAN@SPEED.COM.VE"
                  type="email"
                  required
                />
              </div>

              {/* Phone */}
              <div className="space-y-2 group">
                <label className="font-mono text-[10px] tracking-widest uppercase text-on-surface-variant group-focus-within:text-primary transition-colors" htmlFor="phone">
                  Phone Number
                </label>
                <input
                  className="w-full bg-transparent border-b-2 border-outline-variant focus:border-primary focus:ring-0 text-on-surface font-grotesk py-3 px-0 placeholder:text-on-surface-variant/30 transition-all outline-none"
                  id="phone"
                  placeholder="+58 412 000 0000"
                  type="tel"
                  required
                />
              </div>

              {/* Password */}
              <div className="space-y-2 group">
                <label className="font-mono text-[10px] tracking-widest uppercase text-on-surface-variant group-focus-within:text-primary transition-colors" htmlFor="password">
                  Password
                </label>
                <input
                  className="w-full bg-transparent border-b-2 border-outline-variant focus:border-primary focus:ring-0 text-on-surface font-grotesk py-3 px-0 placeholder:text-on-surface-variant/30 transition-all outline-none"
                  id="password"
                  placeholder="••••••••"
                  type="password"
                  required
                />
              </div>

              {/* CTA */}
              <div className="pt-4">
                <button
                  type="submit"
                  className="w-full bg-primary text-background font-anybody font-black italic uppercase py-5 flex items-center justify-center gap-3 transition-all hover:scale-[1.02] active:scale-95 shadow-glow-blue hover:shadow-glow-blue-lg clip-corner"
                >
                  Completar Registro
                  <span className="material-symbols-outlined">check_circle</span>
                </button>
              </div>
            </form>
          </div>

          {/* Bento Teaser */}
          <div className="mt-8 grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="relative h-40 overflow-hidden border border-white/5 group">
              <img
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuDkFPOQl2v3stsAhMK-W-QWt-6GjClT_7AM4IPb8ZnBjecWLYhxtFsay_vT749G25MA0XQf_WiPKq9pWMQRBSP6NJoH8QtMUt1Vxs6YD_8QL5x204sx_HDAyq_VWvrUakwVRuJz40GC7XgM739noLVVh6zrOTEbbXqQFDIi8vH8HPeRIraOVmfkSuhDeV1frAYJvNgClqciWqe6BG3exNLVAinK48B1WJCDsFJIa31ZFBPZ6GDt3DZ0FWpEq5XpmB4dSzqCatnlVX8"
                className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-110 grayscale opacity-40"
                alt="Skyline"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-background/90 to-transparent" />
              <div className="absolute bottom-4 left-4">
                <span className="bg-primary/20 text-primary text-[9px] font-mono px-2 py-0.5 uppercase tracking-tighter">Exhibition</span>
                <p className="font-anybody text-lg italic font-bold text-white leading-none mt-1 uppercase">JDM Legends</p>
              </div>
            </div>
            <div className="relative h-40 overflow-hidden border border-white/5 group">
              <img
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuC0qPieyimyb5N-68nVrU2FWq17ZfyYhE0VdMa8HoMA8BuVp_Yc_-soI9CSSutF75UcRyWt3ys4pNfQep_TYAhtjhA7fRZgUqJHYPO54M4_TgUZ32BD3Kpd_UQnOyCLV5XWHWNd30zWv0qgereThSY4zEn8J5xKDYn0Ii-iGhTZkuPdfw5tZB2p7Guz_73Loiz1v08eD0QmRq_qA6qGf1y0qmNn6Dr6mJEedLuo5FKua4GPbaYoH3BlJyhwTbLeQFBItdD2bTHX3DU"
                className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-110 grayscale opacity-40"
                alt="Engine"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-background/90 to-transparent" />
              <div className="absolute bottom-4 left-4">
                <span className="bg-primary/20 text-primary text-[9px] font-mono px-2 py-0.5 uppercase tracking-tighter">Performance</span>
                <p className="font-anybody text-lg italic font-bold text-white leading-none mt-1 uppercase">Tuner Bay</p>
              </div>
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  )
}
