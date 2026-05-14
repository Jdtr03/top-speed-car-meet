import { useNavigate, Link } from 'react-router-dom'

export default function UserDashboard() {
  const navigate = useNavigate()

  const handleLogout = () => {
    navigate('/login-participant')
  }

  const vehicles = [
    {
      id: 1,
      make: 'Nissan',
      model: 'Skyline R34 GT-R',
      status: 'Aprobado',
      statusColor: 'bg-green-900/50 text-green-400 border-green-500/30',
      category: 'JDM Class',
      image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCUcuikBUWIux8orDvngovhvoB3U-TYFdWF8wsUyTBoMQ7tphrc66RbZW0SndDkyQs9TsdmjAZYRjjYhVG8-htBVLDebO0znXthfmqj57QtK2vNWPDXehO-oINqs7bRWoShz2E4rqRAnjQ0yUtSh_3HMQYO-NJvaWTJNePPNKDAS4HPPMTNgywv9CCSzz3_Jv9DEDob0Nfbg4OmWyoXYqLEr3baP9155RdyhCHCCSbOOVL8aegBa2RPHp07LJYs3SaJne9WEGdp2Ss',
      progress: '100%'
    },
    {
      id: 2,
      make: 'Porsche',
      model: '911 Turbo S',
      status: 'Revision',
      statusColor: 'bg-orange-900/50 text-orange-400 border-orange-500/30',
      category: 'Euro Spec',
      image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBzHWYveUdLsfvdAoAHdxfRr1Al1K0v8oB2-sSWBs0wEPgrIAk7R5mFU7svIj1aqAb9KWnlPclRhqI10IrlE5q1oolm1ztRIJs1F8IAWK3x0QIpLD70srKsbf11F0h4NK2q2-NoZVhfCXHD_NlZv8bNdRYItj2KvHaFalOadE10NqNQk9FHPQ7m1MPrNnfdZxVqBeiI35BZhq4KkOZZ1hPH-tXa4CLrIWOJzZs0CemN4qc0hGzJV-0cfiNRmi7JQKwe5XrZmJh_000',
      progress: '65%'
    }
  ]

  return (
    <div className="min-h-screen bg-background text-on-surface font-grotesk flex flex-col">
      {/* TopAppBar */}
      <header className="fixed top-0 left-0 w-full z-50 h-20 bg-surface-container-low/80 backdrop-blur-md border-b border-outline-variant flex justify-between items-center px-6 md:px-16">
        <div className="flex items-center gap-6">
          <button className="p-2 hover:bg-surface-variant transition-colors active:scale-95">
            <span className="material-symbols-outlined text-primary">menu</span>
          </button>
          <Link to="/" className="font-anybody text-2xl font-black italic text-primary tracking-tighter uppercase">
            TOP SPEED
          </Link>
        </div>
        <div className="flex items-center gap-4">
          <button 
            onClick={() => navigate('/payment')}
            className="hidden md:flex items-center gap-2 font-mono text-[10px] tracking-widest uppercase text-primary hover:bg-primary/10 px-4 py-2 border border-primary/20 transition-all"
          >
            <span className="material-symbols-outlined text-sm">payments</span>
            Pagos
          </button>
          <button 
            onClick={handleLogout}
            className="flex items-center gap-2 font-mono text-[10px] tracking-widest uppercase text-error hover:bg-error/10 px-4 py-2 border border-error/20 transition-all"
          >
            <span className="material-symbols-outlined text-sm">logout</span>
            Salir
          </button>
          <div className="h-10 w-10 rounded-full bg-primary/20 border border-primary/30 flex items-center justify-center">
            <span className="material-symbols-outlined text-primary">account_circle</span>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-grow pt-32 pb-32 px-6 md:px-16 max-w-7xl mx-auto w-full relative">
        <div className="absolute inset-0 opacity-[0.02] pointer-events-none bg-carbon z-0" />
        
        <header className="mb-16 relative z-10">
          <span className="font-mono text-[10px] tracking-[0.3em] uppercase text-primary mb-2 block">Participant Panel</span>
          <h2 className="font-anybody text-4xl md:text-5xl font-black uppercase italic tracking-tight leading-none">
            Mis <span className="text-primary text-neon">Vehículos</span>
          </h2>
          <div className="h-1 w-24 bg-primary mt-4 shadow-glow-blue"></div>
        </header>

        {/* Bento Grid for Vehicles */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 relative z-10">
          {vehicles.map(car => (
            <div key={car.id} className="group bg-surface-container-lowest border border-outline-variant hover:border-primary/50 transition-all duration-500 overflow-hidden relative">
              {/* Metallic sweep effect */}
              <div className="absolute inset-0 bg-gradient-to-tr from-transparent via-white/5 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-1000 pointer-events-none" />
              
              <div className="aspect-[16/9] relative overflow-hidden bg-surface-container-high">
                <img 
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" 
                  src={car.image} 
                  alt={car.model}
                />
                <div className="absolute top-4 left-4">
                  <span className={`px-3 py-1 font-mono text-[9px] uppercase italic tracking-widest border ${car.statusColor}`}>
                    {car.status}
                  </span>
                </div>
              </div>

              <div className="p-6">
                <div className="flex justify-between items-start mb-6">
                  <div>
                    <p className="font-mono text-[9px] text-outline uppercase mb-1 tracking-widest">{car.make}</p>
                    <h3 className="font-anybody text-xl font-bold uppercase italic leading-none">{car.model}</h3>
                  </div>
                  <span className={`material-symbols-outlined ${car.status === 'Aprobado' ? 'text-primary' : 'text-outline'} text-neon-sm`}>
                    {car.status === 'Aprobado' ? 'verified' : 'pending'}
                  </span>
                </div>

                <div className="w-full h-1 bg-surface-container-highest mb-6 overflow-hidden">
                  <div 
                    className="h-full bg-primary transition-all duration-1000 ease-out shadow-glow-blue" 
                    style={{ width: car.progress }}
                  ></div>
                </div>

                <div className="flex justify-between items-center">
                  <span className="font-mono text-[10px] text-primary uppercase tracking-widest">{car.category}</span>
                  <button className="font-mono text-[10px] uppercase text-on-surface hover:text-primary transition-colors flex items-center gap-1 group/btn">
                    DETALLES 
                    <span className="material-symbols-outlined text-[16px] group-hover/btn:translate-x-1 transition-transform">arrow_forward</span>
                  </button>
                </div>
              </div>
            </div>
          ))}

          {/* Add Vehicle Placeholder */}
          <button 
            onClick={() => navigate('/enroll-vehicle')}
            className="group aspect-[16/9] md:aspect-auto border-2 border-dashed border-outline-variant hover:border-primary transition-all flex flex-col items-center justify-center p-8 bg-surface-container-low/30 min-h-[300px]"
          >
            <div className="h-16 w-16 rounded-full border border-outline-variant group-hover:border-primary flex items-center justify-center mb-4 transition-all">
              <span className="material-symbols-outlined text-4xl text-outline group-hover:text-primary group-hover:scale-110 transition-all">add</span>
            </div>
            <p className="font-anybody text-lg font-bold italic uppercase group-hover:text-primary transition-colors">Inscribir Nuevo Vehículo</p>
            <p className="font-mono text-[10px] text-outline uppercase mt-2 tracking-widest">Siguiente parada: El asfalto</p>
          </button>
        </div>

        {/* Action Section */}
        <section className="mt-24 p-8 md:p-12 border border-primary/20 bg-carbon opacity-90 relative overflow-hidden group">
          <div className="absolute top-0 right-0 w-64 h-64 bg-primary/5 blur-[100px] rounded-full -z-10"></div>
          <div className="relative z-10 flex flex-col md:flex-row items-center justify-between gap-8 text-center md:text-left">
            <div>
              <h3 className="font-anybody text-2xl md:text-3xl font-black uppercase italic mb-2">¿Pagos pendientes?</h3>
              <p className="font-body-md text-on-surface-variant max-w-xl">Asegura tu puesto en la competencia registrando tu comprobante de pago.</p>
            </div>
            <button 
              onClick={() => navigate('/payment')}
              className="bg-primary text-background font-anybody font-black italic uppercase py-5 px-10 shadow-glow-blue hover:shadow-glow-blue-lg active:scale-95 transition-all whitespace-nowrap clip-corner"
            >
              GESTIONAR PAGOS
            </button>
          </div>
        </section>
      </main>

      {/* Mobile Bottom Nav */}
      <nav className="fixed bottom-0 left-0 w-full z-50 flex justify-around items-center h-20 bg-surface-container-lowest/90 backdrop-blur-lg border-t border-outline-variant px-2 md:hidden">
        <button className="flex flex-col items-center justify-center text-primary px-4 py-1">
          <span className="material-symbols-outlined">dashboard</span>
          <span className="font-mono text-[9px] uppercase mt-1">Panel</span>
        </button>
        <button 
          onClick={() => navigate('/enroll-vehicle')}
          className="flex flex-col items-center justify-center text-outline px-4 py-1 hover:text-primary"
        >
          <span className="material-symbols-outlined">directions_car</span>
          <span className="font-mono text-[9px] uppercase mt-1">Autos</span>
        </button>
        <button 
          onClick={() => navigate('/payment')}
          className="flex flex-col items-center justify-center text-outline px-4 py-1 hover:text-primary"
        >
          <span className="material-symbols-outlined">payments</span>
          <span className="font-mono text-[9px] uppercase mt-1">Pagos</span>
        </button>
        <button className="flex flex-col items-center justify-center text-outline px-4 py-1 hover:text-primary">
          <span className="material-symbols-outlined">person</span>
          <span className="font-mono text-[9px] uppercase mt-1">Perfil</span>
        </button>
      </nav>
    </div>
  )
}
