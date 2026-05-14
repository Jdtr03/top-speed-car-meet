import { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { supabase } from '../lib/supabase'

export default function AdminDashboard() {
  const navigate = useNavigate()
  const [loading, setLoading] = useState(true)
  const [stats, setStats] = useState([
    { label: 'Total Solicitudes', value: '0', icon: 'assignment', color: 'text-primary' },
    { label: 'Clientes', value: '0', icon: 'group', color: 'text-primary' },
    { label: 'Aprobados', value: '0', icon: 'check_circle', color: 'text-primary' },
    { label: 'Rechazados', value: '0', icon: 'cancel', color: 'text-error' },
    { label: 'En Espera', value: '0', icon: 'hourglass_empty', color: 'text-primary', pulse: true },
  ])
  const [vehicles, setVehicles] = useState([])
  const [fetching, setFetching] = useState(true)

  const fetchData = async () => {
    try {
      const { count: totalVehicles } = await supabase.from('vehiculos').select('*', { count: 'exact', head: true })
      const { count: totalClientes } = await supabase.from('clientes').select('*', { count: 'exact', head: true })
      const { count: aprobados } = await supabase.from('vehiculos').select('*', { count: 'exact', head: true }).eq('estatus', 'aprobado')
      const { count: rechazados } = await supabase.from('vehiculos').select('*', { count: 'exact', head: true }).eq('estatus', 'rechazado')
      const { count: pendiente } = await supabase.from('vehiculos').select('*', { count: 'exact', head: true }).eq('estatus', 'pendiente')

      setStats([
        { label: 'Total Solicitudes', value: totalVehicles?.toString() || '0', icon: 'assignment', color: 'text-primary' },
        { label: 'Clientes', value: totalClientes?.toString() || '0', icon: 'group', color: 'text-primary' },
        { label: 'Aprobados', value: aprobados?.toString() || '0', icon: 'check_circle', color: 'text-primary' },
        { label: 'Rechazados', value: rechazados?.toString() || '0', icon: 'cancel', color: 'text-error' },
        { label: 'En Espera', value: pendiente?.toString() || '0', icon: 'hourglass_empty', color: 'text-primary', pulse: (pendiente || 0) > 0 },
      ])

      const { data, error } = await supabase
        .from('vehiculos')
        .select(`
          *,
          clientes (
            nombre,
            apellido,
            correo,
            telefono
          )
        `)
        .order('created_at', { ascending: false })

      if (error) throw error
      setVehicles(data || [])
    } catch (err) {
      console.error('Error fetching dashboard data:', err)
    } finally {
      setFetching(false)
    }
  }

  useEffect(() => {
    const checkAdmin = async () => {
      const { data: { user } } = await supabase.auth.getUser()
      if (!user) {
        navigate('/login-admin')
        return
      }

      const { data: profile } = await supabase
        .from('clientes')
        .select('is_admin')
        .eq('id', user.id)
        .single()

      if (!profile?.is_admin) {
        await supabase.auth.signOut()
        navigate('/login-admin')
        return
      }
      
      setLoading(false)
      fetchData()
    }
    checkAdmin()
  }, [navigate])

  const handleUpdateStatus = async (id, newStatus) => {
    try {
      const { error } = await supabase
        .from('vehiculos')
        .update({ estatus: newStatus })
        .eq('id', id)

      if (error) throw error
      fetchData()
    } catch (err) {
      alert('Error al actualizar: ' + err.message)
    }
  }

  const handleLogout = async () => {
    await supabase.auth.signOut()
    window.location.href = '/login-admin'
  }

  if (loading || fetching) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="flex flex-col items-center gap-4">
          <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-primary"></div>
          <p className="font-mono text-[10px] text-primary uppercase tracking-[0.3em] animate-pulse">Sincronizando Base de Datos...</p>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-background text-on-surface font-grotesk flex flex-col md:flex-row">
      {/* Sidebar Desktop */}
      <aside className="w-full md:w-80 md:h-screen bg-surface-container border-r border-outline-variant py-8 px-6 flex flex-col md:fixed left-0 top-0 z-50">
        <div className="mb-12">
          <h1 className="font-anybody text-2xl font-black text-primary italic uppercase tracking-tighter">ADMIN CORE</h1>
          <p className="font-mono text-[9px] text-outline uppercase tracking-widest mt-1">Top Speed Event Management</p>
        </div>

        <nav className="flex-1 space-y-2">
          <div className="bg-primary/10 border-l-4 border-primary px-4 py-3 flex items-center gap-3 text-primary">
            <span className="material-symbols-outlined text-xl">garage</span>
            <span className="font-anybody uppercase italic text-xs font-bold">Gestión de Flota</span>
          </div>
        </nav>

        <button 
          onClick={handleLogout}
          className="mt-auto flex items-center gap-3 text-error hover:bg-error/10 p-4 transition-all uppercase font-anybody italic font-bold text-xs"
        >
          <span className="material-symbols-outlined">logout</span>
          Cerrar Sesión
        </button>
      </aside>

      {/* Main Area */}
      <main className="flex-1 md:ml-80 p-6 md:p-12">
        <header className="mb-12">
          <h2 className="font-anybody text-4xl md:text-5xl font-black italic uppercase tracking-tighter">
            Control de <span className="text-primary text-neon">Aprobaciones</span>
          </h2>
          <div className="h-1 w-24 bg-primary mt-4"></div>
        </header>

        {/* Stats */}
        <section className="grid grid-cols-2 lg:grid-cols-5 gap-4 mb-12">
          {stats.map(stat => (
            <div key={stat.label} className="bg-surface-container-low border border-white/5 p-5">
              <div className="flex justify-between items-start mb-2">
                <span className="font-mono text-[8px] text-outline uppercase tracking-widest">{stat.label}</span>
                <span className={`material-symbols-outlined ${stat.color} text-lg`}>{stat.icon}</span>
              </div>
              <p className={`font-anybody text-2xl font-black italic ${stat.color}`}>{stat.value}</p>
            </div>
          ))}
        </section>

        {/* Vehicle List */}
        <div className="grid grid-cols-1 xl:grid-cols-2 gap-6">
          {vehicles.map(car => (
            <div key={car.id} className="bg-surface-container-lowest border border-outline-variant p-6 flex flex-col lg:flex-row gap-6 relative group">
              {/* Image Preview */}
              <div className="w-full lg:w-48 flex flex-col gap-2">
                <div className="h-32 bg-black overflow-hidden border border-outline-variant relative">
                   <img src={car.foto_frontal_url} className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-500" alt="front" />
                   <div className="absolute top-0 right-0 bg-primary px-1.5 py-0.5 text-[8px] font-mono text-background font-bold uppercase">FRONT</div>
                </div>
                <div className="h-32 bg-black overflow-hidden border border-outline-variant relative">
                   <img src={car.foto_trasera_url} className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-500" alt="rear" />
                   <div className="absolute top-0 right-0 bg-primary px-1.5 py-0.5 text-[8px] font-mono text-background font-bold uppercase">REAR</div>
                </div>
              </div>

              {/* Data */}
              <div className="flex-1 flex flex-col">
                <div className="flex justify-between items-start mb-4">
                   <div>
                     <span className="bg-primary/20 text-primary px-2 py-0.5 font-anybody italic font-bold text-[11px] border border-primary/30 uppercase">{car.placa || 'Sin Placa'}</span>
                     <h3 className="font-anybody text-xl font-black italic uppercase mt-2">{car.marca} {car.modelo} {car.anio}</h3>
                   </div>
                   <div className={`px-2 py-1 font-mono text-[8px] uppercase font-bold border ${
                     car.estatus === 'aprobado' ? 'border-green-500 text-green-500 bg-green-500/10' : 
                     car.estatus === 'rechazado' ? 'border-red-500 text-red-500 bg-red-500/10' : 
                     'border-orange-500 text-orange-500 bg-orange-500/10'
                   }`}>
                     {car.estatus}
                   </div>
                </div>

                <div className="grid grid-cols-2 gap-4 mb-6 text-[10px] font-mono uppercase tracking-widest text-outline">
                   <div className="p-2 bg-surface-container-high/30 border border-white/5">
                      <p className="text-primary mb-1">Dueño:</p>
                      <p className="text-white font-bold">{car.clientes?.nombre} {car.clientes?.apellido}</p>
                   </div>
                   <div className="p-2 bg-surface-container-high/30 border border-white/5">
                      <p className="text-primary mb-1">Contacto:</p>
                      <p className="text-white font-bold">{car.clientes?.telefono}</p>
                      <p className="lowercase opacity-60 text-[8px]">{car.clientes?.correo}</p>
                   </div>
                </div>

                <div className="mt-auto flex gap-3">
                   {car.estatus === 'pendiente' ? (
                     <>
                        <button 
                          onClick={() => handleUpdateStatus(car.id, 'aprobado')}
                          className="flex-1 bg-green-600 hover:bg-green-700 text-white font-anybody font-black italic py-3 text-xs uppercase transition-all shadow-lg active:scale-95"
                        >
                          Aprobar
                        </button>
                        <button 
                          onClick={() => handleUpdateStatus(car.id, 'rechazado')}
                          className="flex-1 bg-red-600 hover:bg-red-700 text-white font-anybody font-black italic py-3 text-xs uppercase transition-all shadow-lg active:scale-95"
                        >
                          Rechazar
                        </button>
                     </>
                   ) : (
                     <button 
                       onClick={() => handleUpdateStatus(car.id, 'pendiente')}
                       className="w-full border border-outline-variant text-outline font-mono text-[9px] py-3 uppercase tracking-widest hover:border-primary hover:text-primary transition-all"
                     >
                       Mover a Pendiente (Re-evaluar)
                     </button>
                   )}
                </div>
              </div>
            </div>
          ))}
        </div>
      </main>
    </div>
  )
}
