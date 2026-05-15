import { useEffect, useState } from 'react'
import { useNavigate, Link } from 'react-router-dom'
import { supabase } from '../lib/supabase'

export default function UserDashboard() {
  const navigate = useNavigate()
  const [loading, setLoading] = useState(true)
  const [userProfile, setUserProfile] = useState(null)
  const [vehicles, setVehicles] = useState([])
  const [fetching, setFetching] = useState(true)

  useEffect(() => {
    let user_id = null;
    const checkUser = async () => {
      const { data: { user } } = await supabase.auth.getUser()
      
      if (!user) {
        navigate('/login-participant')
        return
      }

      user_id = user.id;

      // Fetch Profile
      const { data: profile, error: profileError } = await supabase
        .from('clientes')
        .select('*')
        .eq('id', user.id)
        .single()

      if (profileError) {
        console.error('Error fetching profile:', profileError)
      } else {
        setUserProfile(profile)
      }

      setLoading(false)
      fetchData(user.id)

      // REALTIME SUBSCRIPTION
      const vehicleSubscription = supabase
        .channel('realtime_dashboard')
        .on('postgres_changes', { 
          event: '*', 
          schema: 'public', 
          table: 'vehiculos',
          filter: `cliente_id=eq.${user_id}`
        }, () => {
          console.log('Cambio detectado en vehículos, refrescando...')
          fetchData(user_id)
        })
        .on('postgres_changes', { 
          event: '*', 
          schema: 'public', 
          table: 'pagos'
          // Nota: Los pagos no tienen cliente_id directo, se refrescan igual
        }, () => {
          console.log('Cambio detectado en pagos, refrescando...')
          fetchData(user_id)
        })
        .subscribe()

      return () => {
        supabase.removeChannel(vehicleSubscription)
      }
    }

    checkUser()
  }, [navigate])

  const fetchData = async (userId) => {
    setFetching(true)
    try {
      const { data, error } = await supabase
        .from('vehiculos')
        .select('*')
        .eq('cliente_id', userId)
        .order('created_at', { ascending: false })

      if (error) throw error
      setVehicles(data || [])
    } catch (err) {
      console.error('Error fetching vehicles:', err)
    } finally {
      setFetching(false)
    }
  }

  const handleLogout = async () => {
    await supabase.auth.signOut()
    window.location.href = '/login-participant'
  }

  const getStatusConfig = (status) => {
    switch (status) {
      case 'aprobado':
        return { 
          label: 'Aprobado', 
          color: 'bg-green-900/50 text-green-400 border-green-500/30', 
          icon: 'verified',
          progress: '100%'
        }
      case 'rechazado':
        return { 
          label: 'Rechazado', 
          color: 'bg-red-900/50 text-red-400 border-red-500/30', 
          icon: 'cancel',
          progress: '100%'
        }
      case 'pendiente':
      default:
        return { 
          label: 'En Revisión', 
          color: 'bg-orange-900/50 text-orange-400 border-orange-500/30', 
          icon: 'pending',
          progress: '65%'
        }
    }
  }

  if (loading) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="flex flex-col items-center gap-4">
          <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-primary shadow-glow-blue"></div>
          <p className="font-mono text-[10px] text-primary uppercase tracking-[0.3em] animate-pulse">Cargando Perfil...</p>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-background text-on-surface font-grotesk flex flex-col">
      {/* TopAppBar */}
      <header className="fixed top-0 left-0 w-full z-50 h-20 bg-surface-container-low/80 backdrop-blur-md border-b border-outline-variant flex justify-between items-center px-4 md:px-16">
        <div className="flex items-center gap-3 md:gap-6">
          <button className="p-2 hover:bg-surface-variant transition-colors active:scale-95">
            <span className="material-symbols-outlined text-primary">menu</span>
          </button>
          <Link to="/" className="font-anybody text-xl md:text-2xl font-black italic text-primary tracking-tighter uppercase">
            TOP SPEED
          </Link>
        </div>
        <div className="flex items-center gap-2 md:gap-4">
          <div className="hidden lg:flex flex-col items-end mr-2">
            <span className="font-anybody text-xs font-bold italic uppercase leading-none">{userProfile?.nombre} {userProfile?.apellido}</span>
            <span className="font-mono text-[8px] text-outline uppercase tracking-widest">{userProfile?.cedula}</span>
          </div>
          <button
            onClick={() => navigate('/payment')}
            className="flex items-center gap-2 font-mono text-[9px] md:text-[10px] tracking-widest uppercase text-primary hover:bg-primary/10 px-3 md:px-4 py-2 border border-primary/20 transition-all"
          >
            <span className="material-symbols-outlined text-sm">payments</span>
            <span className="hidden sm:inline">Pagos</span>
          </button>
          <button
            onClick={handleLogout}
            className="hidden sm:flex items-center gap-2 font-mono text-[10px] tracking-widest uppercase text-error hover:bg-error/10 px-4 py-2 border border-error/20 transition-all"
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
          <span className="font-mono text-[10px] tracking-[0.3em] uppercase text-primary mb-2 block">panel de usuario</span>
          <h2 className="font-anybody text-4xl md:text-5xl font-black uppercase italic tracking-tight leading-none">
            Mis <span className="text-primary text-neon">Vehículos</span>
          </h2>
          <div className="h-1 w-24 bg-primary mt-4 shadow-glow-blue"></div>
        </header>

        {/* Bento Grid for Vehicles */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 relative z-10">
          {fetching ? (
            <div className="col-span-full py-20 text-center">
               <div className="animate-spin rounded-full h-8 w-8 border-t-2 border-primary mx-auto mb-4"></div>
               <p className="font-mono text-[10px] text-outline uppercase tracking-widest">Sincronizando garaje...</p>
            </div>
          ) : vehicles.length === 0 ? (
            <div className="col-span-full py-16 border-2 border-dashed border-outline-variant/30 flex flex-col items-center justify-center">
              <span className="material-symbols-outlined text-6xl text-outline-variant mb-4">directions_car</span>
              <p className="font-anybody italic text-outline uppercase tracking-widest">No tienes vehículos registrados</p>
            </div>
          ) : (
            vehicles.map(car => {
              const config = getStatusConfig(car.estatus)
              return (
                <div key={car.id} className="group bg-surface-container-lowest border border-outline-variant hover:border-primary/50 transition-all duration-500 overflow-hidden relative">
                  <div className="absolute inset-0 bg-gradient-to-tr from-transparent via-white/5 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-1000 pointer-events-none" />

                  <div className="aspect-[16/9] relative overflow-hidden bg-surface-container-high">
                    <img
                      className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110 grayscale group-hover:grayscale-0"
                      src={car.foto_frontal_url || 'https://via.placeholder.com/400x300?text=SIN+FOTO'}
                      alt={car.modelo}
                    />
                    <div className="absolute top-4 left-4">
                      <span className={`px-3 py-1 font-mono text-[9px] uppercase italic tracking-widest border ${config.color}`}>
                        {config.label}
                      </span>
                    </div>
                    {/* Placa en el preview */}
                    <div className="absolute bottom-4 right-4">
                      <span className="bg-black/80 text-white px-2 py-1 font-anybody italic font-bold text-[10px] border border-white/20">
                        {car.placa}
                      </span>
                    </div>
                  </div>

                  <div className="p-6">
                    <div className="flex justify-between items-start mb-6">
                      <div>
                        <p className="font-mono text-[9px] text-outline uppercase mb-1 tracking-widest">{car.marca} {car.anio}</p>
                        <h3 className="font-anybody text-xl font-bold uppercase italic leading-none">{car.modelo}</h3>
                      </div>
                      <span className={`material-symbols-outlined ${car.estatus === 'aprobado' ? 'text-primary' : 'text-outline'} text-neon-sm`}>
                        {config.icon}
                      </span>
                    </div>

                    <div className="w-full h-1 bg-surface-container-highest mb-6 overflow-hidden">
                      <div
                        className="h-full bg-primary transition-all duration-1000 ease-out shadow-glow-blue"
                        style={{ width: config.progress }}
                      ></div>
                    </div>

                    <div className="flex justify-between items-center">
                      <span className="font-mono text-[10px] text-primary uppercase tracking-widest">{car.tipo_vehiculo}</span>
                      {car.estatus === 'aprobado' && (
                        <button 
                          onClick={() => navigate(`/payment?vehicleId=${car.id}`)}
                          className="font-mono text-[10px] uppercase text-primary hover:text-neon transition-colors flex items-center gap-1 group/btn"
                        >
                          PAGAR
                          <span className="material-symbols-outlined text-[16px] group-hover/btn:translate-x-1 transition-transform">payments</span>
                        </button>
                      )}
                    </div>
                  </div>
                </div>
              )
            })
          )}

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
