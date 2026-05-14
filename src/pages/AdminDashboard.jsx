import { useNavigate } from 'react-router-dom'

export default function AdminDashboard() {
  const navigate = useNavigate()

  const handleLogout = () => {
    navigate('/login-admin')
  }

  const stats = [
    { label: 'Total Solicitudes', value: '1,284', trend: '+12%', icon: 'assignment', color: 'text-primary' },
    { label: 'Clientes', value: '856', trend: '+5%', icon: 'group', color: 'text-primary' },
    { label: 'Aprobados', value: '412', trend: '66%', icon: 'check_circle', color: 'text-primary' },
    { label: 'Rechazados', value: '89', trend: '-2%', icon: 'cancel', color: 'text-error' },
    { label: 'En Espera', value: '18', trend: 'URGENTE', icon: 'hourglass_empty', color: 'text-primary', pulse: true },
  ]

  const vehicles = [
    {
      owner: 'Marco Ferraro',
      type: 'Elite Member',
      make: 'Nissan GT-R R35 Nismo',
      specs: '750HP | Twin Turbo | AWD',
      date: 'Oct 24, 2023',
      priority: 'Priority Review',
      images: [
        'https://lh3.googleusercontent.com/aida-public/AB6AXuAh21CincF1oYVAgcUj5aERBD-TpSHKZJnk7sgtH_b4IWWi8MyeKZpuGoUuRz5ysSenPTHsMIj2scnj6SZVVl1juIzxozpogP3tCjUgAcJOrxV4TTnl-4Cr9iGL0zefmYgkpbEXLUbzp_rJOZBJOfNJTRR1yDP-9JPoqik0F5ke2jBuIVGLg1UOP2v6WcHelc2Uw6iS_5ntUa-HFESvJGpXYmsy3djTbwTz8y8KZIXuIEquP6yKaZMz_9zjZbXKIfRnAj5e5y_SEWQ',
        'https://lh3.googleusercontent.com/aida-public/AB6AXuBCJ4ZvAMFAIQsBeFQK4sWc4OgCUc6e-m-0EJDD-4Rx-6m-cS7M8nOPAPQFEpDnK6j60KOLOcOr6Mxdyg4U6c4rT-U6nZP1R24VeZzICwOKfx-0_NSXag3vulSnvO-t3e9mYPVfMhX8AwkO45vyLzfNBEc8_YWRk3XZxouFV4AEKoYaj8oI-usVi7b9iP2C0ZighwJgdFBTb5svPKDG6o4XOkPFxqIorRppbowPSZA0mS2CGSSdI2e9ypNhxy26pdZUKwT-Aw-YLxg'
      ]
    },
    {
      owner: 'Sara J. Miller',
      type: 'New Applicant',
      make: 'Dodge Charger 1969',
      specs: 'V8 HEMI | Supercharged',
      date: 'Oct 25, 2023',
      priority: 'Standard Review',
      images: [
        'https://lh3.googleusercontent.com/aida-public/AB6AXuBUiQHaXRH1CzYOQ8XRSkkxlsULobs3tRtRugdvJnTl3erRIRiHO3RVHc0rFyVUg6QVtMIkFwhsukdSapvKK0oJ4mxp6UNMX6WcsM0aKpLkBiOQjvmLBOS55Ym1eHWJt0eH6fJPmkNw6Ch-ckn3WA-fSJFDrJNDKepXaGJ5f2npwJXBYSmnxCpK1U91NkM1vZDUB4USnsdXQxrC4pnbnTlt7dNi36e87KvK8rjSxXPa86mFafN4XkDjag9bstaM1eMuM8T3gEBRxSM',
        'https://lh3.googleusercontent.com/aida-public/AB6AXuBCmBgnQkgpvftF47qTo8vy2JqGgN-BoLSLj1pJe13H6W5aTIznARhe0EpEFb29eIm5DFKG-0G9pSZJNbXc8nLw7-qjMHBtdQGAijed-jvVm7HLiq37zW8cGY65bvHJwu91rPu0MrEi3J_cwuRPS64l6kplWkM0_tuOz4eT5uyIp-ZB5qqQ172mewByd0AQrLRiTMGWY0VGetjqEp9-8vrLnT1SM_m1OA4-8YAaPadF9Qec5gBsvAP9Quy8Dh1yp_IdxT2oZDz8cBw'
      ]
    }
  ]

  return (
    <div className="min-h-screen bg-background text-on-surface font-grotesk flex">
      {/* Sidebar Desktop */}
      <aside className="hidden md:flex flex-col h-screen w-80 bg-surface-container border-r border-outline-variant py-8 fixed left-0 top-0 z-50">
        <div className="px-8 mb-12">
          <div className="flex items-center gap-3 mb-2">
            <span className="material-symbols-outlined text-primary text-4xl">terminal</span>
            <h1 className="font-anybody text-xl font-black text-primary italic uppercase leading-none">ADMIN PORTAL</h1>
          </div>
          <div className="flex flex-col">
            <span className="font-mono text-[9px] text-on-surface uppercase tracking-[0.2em]">Technical Director</span>
            <span className="font-mono text-[9px] text-outline uppercase tracking-widest">v2.4.0-PRO</span>
          </div>
        </div>

        <nav className="flex-1 space-y-1">
          <button className="flex items-center gap-4 w-full px-8 py-4 bg-primary/10 text-primary font-bold italic border-l-4 border-primary transition-all">
            <span className="material-symbols-outlined">event</span>
            <span className="font-anybody uppercase text-sm italic">Overview</span>
          </button>
          <button className="flex items-center gap-4 w-full px-8 py-4 text-on-surface-variant hover:bg-surface-variant transition-all">
            <span className="material-symbols-outlined">verified</span>
            <span className="font-anybody uppercase text-sm italic">Aprobaciones</span>
          </button>
          <button className="flex items-center gap-4 w-full px-8 py-4 text-on-surface-variant hover:bg-surface-variant transition-all">
            <span className="material-symbols-outlined">group</span>
            <span className="font-anybody uppercase text-sm italic">Participantes</span>
          </button>
          <button className="flex items-center gap-4 w-full px-8 py-4 text-on-surface-variant hover:bg-surface-variant transition-all">
            <span className="material-symbols-outlined">analytics</span>
            <span className="font-anybody uppercase text-sm italic">Reportes</span>
          </button>
        </nav>

        <div className="px-8 mt-auto pt-8 border-t border-outline-variant/20">
          <button 
            onClick={handleLogout}
            className="flex items-center gap-4 w-full py-4 text-error hover:bg-error/5 transition-all group"
          >
            <span className="material-symbols-outlined group-hover:scale-110 transition-transform">logout</span>
            <span className="font-anybody uppercase text-sm italic">Cerrar Sesión</span>
          </button>
        </div>
      </aside>

      {/* Main Content Area */}
      <main className="flex-1 md:ml-80">
        {/* Header */}
        <header className="flex justify-between items-center w-full px-6 md:px-16 h-20 bg-surface-container-low/50 backdrop-blur-md border-b border-outline-variant sticky top-0 z-40">
          <div className="flex items-center gap-4">
            <button className="md:hidden material-symbols-outlined text-primary p-2">menu</button>
            <span className="font-anybody text-2xl font-black italic text-primary tracking-tighter uppercase">TOP SPEED</span>
          </div>
          <div className="flex items-center gap-6">
            <div className="hidden lg:flex items-center gap-8 font-mono text-[10px] tracking-widest uppercase">
              <span className="text-primary font-black">DASHBOARD</span>
              <span className="text-on-surface-variant hover:text-primary transition-colors cursor-pointer">FLEET</span>
              <span className="text-on-surface-variant hover:text-primary transition-colors cursor-pointer">LOGS</span>
            </div>
            <div className="h-10 w-10 rounded-full bg-primary/20 border border-primary/30 flex items-center justify-center">
              <span className="material-symbols-outlined text-primary">account_circle</span>
            </div>
          </div>
        </header>

        <div className="p-6 md:p-16 relative">
          <div className="absolute inset-0 opacity-[0.01] pointer-events-none bg-carbon z-0" />
          
          {/* Stats Grid */}
          <section className="grid grid-cols-2 lg:grid-cols-5 gap-4 mb-16 relative z-10">
            {stats.map(stat => (
              <div key={stat.label} className="bg-surface-container-lowest border border-outline-variant p-6 flex flex-col justify-between hover:border-primary transition-all group shadow-xl">
                <div className="flex justify-between items-start mb-4">
                  <span className="font-mono text-[9px] uppercase text-outline tracking-widest">{stat.label}</span>
                  <span className={`material-symbols-outlined ${stat.color} text-xl ${stat.pulse ? 'animate-pulse' : ''}`}>{stat.icon}</span>
                </div>
                <div className="flex items-baseline gap-2">
                  <span className={`font-anybody text-3xl font-black italic ${stat.color}`}>{stat.value}</span>
                  <span className={`font-mono text-[9px] ${stat.color} opacity-70`}>{stat.trend}</span>
                </div>
              </div>
            ))}
          </section>

          {/* Section Header */}
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12 relative z-10">
            <div>
              <h2 className="font-anybody text-4xl md:text-5xl font-black text-on-surface italic uppercase tracking-tighter leading-none mb-2">
                Gestión de <span className="text-primary text-neon">Aprobaciones</span>
              </h2>
              <p className="font-grotesk text-outline uppercase text-[10px] tracking-widest">Revisión de flota técnica para el evento</p>
            </div>
            <div className="flex gap-4">
              <button className="px-6 py-3 border border-outline-variant text-on-surface font-mono text-[10px] uppercase tracking-widest hover:bg-on-surface hover:text-background transition-all">Filter</button>
              <button className="px-6 py-3 bg-primary text-background font-anybody font-black italic text-xs uppercase shadow-glow-blue hover:shadow-glow-blue-lg transition-all clip-corner">Export CSV</button>
            </div>
          </div>

          {/* Vehicles List */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 relative z-10">
            {vehicles.map((car, idx) => (
              <div key={idx} className="bg-surface-container-low border border-outline-variant hover:border-primary/50 transition-all p-6 group">
                <div className="grid grid-cols-2 gap-2 mb-6">
                  {car.images.map((img, i) => (
                    <div key={i} className="relative h-24 overflow-hidden bg-surface-container-high border border-outline-variant group-hover:border-primary/30 transition-all">
                      <img className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-700" src={img} alt="car" />
                      <div className="absolute bottom-0 right-0 px-1.5 py-0.5 bg-background/80 backdrop-blur-sm">
                        <span className="font-mono text-[8px] text-on-surface uppercase font-bold">{i === 0 ? 'FRONT' : 'REAR'}</span>
                      </div>
                    </div>
                  ))}
                </div>
                
                <div className="space-y-6 border-t border-outline-variant/30 pt-6">
                  <div>
                    <span className="font-mono text-[9px] text-outline uppercase block mb-1 tracking-widest">Owner</span>
                    <p className="font-anybody text-xl font-bold text-on-surface italic leading-none">{car.owner}</p>
                    <span className="font-mono text-[9px] text-primary uppercase tracking-widest">{car.type}</span>
                  </div>
                  <div>
                    <span className="font-mono text-[9px] text-outline uppercase block mb-1 tracking-widest">Vehicle</span>
                    <p className="font-grotesk font-bold text-sm uppercase">{car.make}</p>
                    <p className="font-mono text-[9px] text-outline uppercase tracking-widest">{car.specs}</p>
                  </div>
                </div>

                <div className="flex gap-2 mt-8">
                  <button className="flex-1 flex items-center justify-center gap-2 bg-primary text-background font-anybody font-black italic py-3 text-xs uppercase clip-corner shadow-glow-blue hover:shadow-glow-blue-lg transition-all active:scale-95">
                    <span className="material-symbols-outlined text-sm">check_circle</span>
                    Aprobar
                  </button>
                  <button className="flex-1 flex items-center justify-center gap-2 border border-error text-error font-anybody font-black italic py-3 text-xs uppercase clip-corner hover:bg-error hover:text-white transition-all active:scale-95">
                    <span className="material-symbols-outlined text-sm">cancel</span>
                    Rechazar
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </main>

      {/* Mobile Bottom Nav */}
      <nav className="fixed bottom-0 left-0 w-full z-50 flex justify-around items-center h-20 bg-surface-container-lowest/90 backdrop-blur-lg border-t border-outline-variant px-2 md:hidden">
        <button className="flex flex-col items-center justify-center text-primary px-4 py-1">
          <span className="material-symbols-outlined">dashboard</span>
          <span className="font-mono text-[9px] uppercase mt-1">Admin</span>
        </button>
        <button className="flex flex-col items-center justify-center text-outline px-4 py-1">
          <span className="material-symbols-outlined">analytics</span>
          <span className="font-mono text-[9px] uppercase mt-1">Data</span>
        </button>
        <button 
          onClick={handleLogout}
          className="flex flex-col items-center justify-center text-error px-4 py-1"
        >
          <span className="material-symbols-outlined">logout</span>
          <span className="font-mono text-[9px] uppercase mt-1">Salir</span>
        </button>
      </nav>
    </div>
  )
}
