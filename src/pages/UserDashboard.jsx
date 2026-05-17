import { useEffect, useState } from 'react'
import { useNavigate, Link } from 'react-router-dom'
import Navbar from '../components/Navbar'
import { supabase } from '../lib/supabase'
import BehaviorPolicyModal from '../components/BehaviorPolicyModal'

export default function UserDashboard() {
  const navigate = useNavigate()
  const [loading, setLoading] = useState(true)
  const [userProfile, setUserProfile] = useState(null)
  const [vehicles, setVehicles] = useState([])
  const [payments, setPayments] = useState([])
  const [fetching, setFetching] = useState(true)
  const [showBlockingModal, setShowBlockingModal] = useState(false)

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
        // Verificamos si ha aceptado los términos en BD o LocalStorage
        const localAccepted = localStorage.getItem(`ts_terms_${user.id}`) === 'true'
        const dbAccepted = profile.terminos_aceptados === true
        
        if (!dbAccepted && !localAccepted) {
          setShowBlockingModal(true)
        }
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
      // Fetch vehicles
      const { data: vData, error: vError } = await supabase
        .from('vehiculos')
        .select('*')
        .eq('cliente_id', userId)
        .order('created_at', { ascending: false })

      if (vError) throw vError
      setVehicles(vData || [])

      // Fetch all payments for this user's vehicles
      const vehicleIds = (vData || []).map(v => v.id)
      if (vehicleIds.length > 0) {
        const { data: pData } = await supabase
          .from('pagos')
          .select('*')
          .in('vehiculo_id', vehicleIds)
          .order('fecha_registro_sistema', { ascending: false })
        
        setPayments(pData || [])
      } else {
        setPayments([])
      }
    } catch (err) {
      console.error('Error fetching data:', err)
    } finally {
      setFetching(false)
    }
  }

  const handleAcceptTerms = async () => {
    if (!userProfile) return
    const userId = userProfile.id
    
    try {
      const { error: updateError } = await supabase
        .from('clientes')
        .update({ terminos_aceptados: true })
        .eq('id', userId)

      if (updateError) {
        if (updateError.message.includes('terminos_aceptados') || updateError.code === '42703') {
          console.warn('La columna terminos_aceptados no existe en Supabase. Registrando aceptación en local storage.')
        } else {
          console.error('Error actualizando aceptación de términos en Supabase:', updateError)
        }
      }
    } catch (err) {
      console.error('Excepción al actualizar términos:', err)
    } finally {
      localStorage.setItem(`ts_terms_${userId}`, 'true')
      setShowBlockingModal(false)
      setUserProfile(prev => prev ? { ...prev, terminos_aceptados: true } : null)
    }
  }

  // Obtener el estatus del pago para un vehículo determinado
  const getPaymentStatus = (vehicleId) => {
    const vehiclePayments = payments.filter(p => p.vehiculo_id === vehicleId)
    if (vehiclePayments.length === 0) return 'sin_pago'
    
    // Prioridad: aprobado > pendiente > rechazado
    if (vehiclePayments.some(p => p.estatus === 'aprobado')) return 'aprobado'
    if (vehiclePayments.some(p => p.estatus === 'pendiente')) return 'pendiente'
    return 'rechazado'
  }

  const getVehicleStatusConfig = (status) => {
    switch (status) {
      case 'aprobado':
        return { 
          label: 'Aprobado', 
          color: 'bg-green-900/50 text-green-400 border-green-500/30', 
          icon: 'verified',
          dotColor: 'bg-green-400'
        }
      case 'rechazado':
        return { 
          label: 'Rechazado', 
          color: 'bg-red-900/50 text-red-400 border-red-500/30', 
          icon: 'cancel',
          dotColor: 'bg-red-400'
        }
      case 'pendiente':
      default:
        return { 
          label: 'En Revisión', 
          color: 'bg-orange-900/50 text-orange-400 border-orange-500/30', 
          icon: 'pending',
          dotColor: 'bg-orange-400'
        }
    }
  }

  const getPaymentStatusConfig = (status) => {
    switch (status) {
      case 'aprobado':
        return { 
          label: 'Aprobado', 
          color: 'bg-green-900/40 text-green-400 border-green-500/30',
          icon: 'paid',
          dotColor: 'bg-green-400'
        }
      case 'pendiente':
        return { 
          label: 'En Revisión', 
          color: 'bg-yellow-900/40 text-yellow-400 border-yellow-500/30',
          icon: 'schedule',
          dotColor: 'bg-yellow-400'
        }
      case 'rechazado':
        return { 
          label: 'Rechazado', 
          color: 'bg-red-900/40 text-red-400 border-red-500/30',
          icon: 'money_off',
          dotColor: 'bg-red-400'
        }
      case 'sin_pago':
      default:
        return { 
          label: 'Sin Pago Cargado', 
          color: 'bg-neutral-800/50 text-neutral-400 border-neutral-500/30',
          icon: 'credit_card_off',
          dotColor: 'bg-neutral-500'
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
      <Navbar />

      {/* Main Content */}
      <main className="flex-grow pt-32 pb-32 px-6 md:px-16 max-w-7xl mx-auto w-full relative">
        <div className="absolute inset-0 opacity-[0.02] pointer-events-none bg-carbon z-0" />

        <header className="mb-16 relative z-10">
          <span className="font-mono text-[10px] tracking-[0.3em] uppercase text-primary mb-2 block">panel de usuario</span>
          <h2 className="font-anybody text-4xl md:text-5xl font-black uppercase italic tracking-tight leading-none">
            Mis <span className="text-primary text-neon">Vehículos</span>
          </h2>
          <div className="h-1 w-24 bg-primary mt-4 shadow-glow-blue"></div>
          {userProfile && (
            <div className="mt-4 flex items-center gap-3">
              <span className="font-anybody text-sm font-bold italic uppercase">{userProfile.nombre} {userProfile.apellido}</span>
              <span className="font-mono text-[9px] text-outline uppercase">• {userProfile.cedula}</span>
            </div>
          )}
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
              const vehicleConfig = getVehicleStatusConfig(car.estatus)
              const paymentStatus = getPaymentStatus(car.id)
              const paymentConfig = getPaymentStatusConfig(paymentStatus)
              return (
                <div key={car.id} className="group bg-surface-container-lowest border border-outline-variant hover:border-primary/50 transition-all duration-500 overflow-hidden relative">
                  <div className="absolute inset-0 bg-gradient-to-tr from-transparent via-white/5 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-1000 pointer-events-none" />

                  <div className="aspect-[16/9] relative overflow-hidden bg-surface-container-high">
                    <img
                      className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                      src={car.foto_frontal_url || 'https://via.placeholder.com/400x300?text=SIN+FOTO'}
                      alt={car.modelo}
                    />
                    {/* Placa en el preview */}
                    <div className="absolute bottom-4 right-4">
                      <span className="bg-black/80 text-white px-2 py-1 font-anybody italic font-bold text-[10px] border border-white/20">
                        {car.placa}
                      </span>
                    </div>
                  </div>

                  <div className="p-6">
                    <div className="flex justify-between items-start mb-4">
                      <div>
                        <p className="font-mono text-[9px] text-outline uppercase mb-1 tracking-widest">{car.marca} {car.anio}</p>
                        <h3 className="font-anybody text-xl font-bold uppercase italic leading-none">{car.modelo}</h3>
                      </div>
                      <span className="font-mono text-[10px] text-primary uppercase tracking-widest">{car.tipo_vehiculo}</span>
                    </div>

                    {/* ═══ ESTATUS DEL VEHÍCULO ═══ */}
                    <div className={`flex items-center gap-3 px-4 py-3 mb-2 border ${vehicleConfig.color} transition-all`}>
                      <div className={`w-2 h-2 rounded-full ${vehicleConfig.dotColor} animate-pulse shrink-0`} />
                      <span className="material-symbols-outlined text-[16px]">{vehicleConfig.icon}</span>
                      <div className="flex-1 min-w-0">
                        <p className="font-mono text-[8px] uppercase tracking-widest opacity-70 leading-none">Vehículo</p>
                        <p className="font-anybody text-xs font-bold italic uppercase leading-tight">{vehicleConfig.label}</p>
                      </div>
                    </div>

                    {/* ═══ ESTATUS DEL PAGO ═══ */}
                    <div className={`flex items-center gap-3 px-4 py-3 border ${paymentConfig.color} transition-all`}>
                      <div className={`w-2 h-2 rounded-full ${paymentConfig.dotColor} ${paymentStatus === 'pendiente' ? 'animate-pulse' : ''} shrink-0`} />
                      <span className="material-symbols-outlined text-[16px]">{paymentConfig.icon}</span>
                      <div className="flex-1 min-w-0">
                        <p className="font-mono text-[8px] uppercase tracking-widest opacity-70 leading-none">Pago</p>
                        <p className="font-anybody text-xs font-bold italic uppercase leading-tight">{paymentConfig.label}</p>
                      </div>
                    </div>

                    {/* Botón de pagar solo si vehículo aprobado y no hay pago aprobado */}
                    {car.estatus === 'aprobado' && paymentStatus !== 'aprobado' && (
                      <button 
                        onClick={() => navigate(`/payment?vehicleId=${car.id}`)}
                        className="w-full mt-4 font-mono text-[10px] uppercase text-primary hover:bg-primary/10 py-3 border border-primary/30 transition-all flex items-center justify-center gap-2 group/btn"
                      >
                        <span className="material-symbols-outlined text-[16px]">payments</span>
                        {paymentStatus === 'rechazado' ? 'REINTENTAR PAGO' : 'REGISTRAR PAGO'}
                        <span className="material-symbols-outlined text-[16px] group-hover/btn:translate-x-1 transition-transform">arrow_forward</span>
                      </button>
                    )}

                    {/* Badge de inscripción completada */}
                    {car.estatus === 'aprobado' && paymentStatus === 'aprobado' && (
                      <div className="mt-4 bg-green-900/20 border border-green-500/30 py-3 text-center">
                        <p className="font-anybody text-[10px] font-bold italic uppercase text-green-400 flex items-center justify-center gap-2">
                          <span className="material-symbols-outlined text-sm">verified</span>
                          Inscripción Completada
                        </p>
                      </div>
                    )}
                  </div>
                </div>
              )
            })
          )}

          {/* Add Vehicle Placeholder */}
          <button
            onClick={() => navigate('/enroll-vehicle')}
            className="group border-2 border-dashed border-outline-variant hover:border-primary transition-all flex flex-col items-center justify-center p-6 md:p-8 bg-surface-container-low/30 min-h-[180px] md:min-h-[300px]"
          >
            <div className="h-14 w-14 md:h-16 md:w-16 rounded-full border border-outline-variant group-hover:border-primary flex items-center justify-center mb-3 md:mb-4 transition-all">
              <span className="material-symbols-outlined text-3xl md:text-4xl text-outline group-hover:text-primary group-hover:scale-110 transition-all">add</span>
            </div>
            <p className="font-anybody text-base md:text-lg font-bold italic uppercase group-hover:text-primary transition-colors">Inscribir Nuevo Vehículo</p>
            <p className="font-mono text-[9px] md:text-[10px] text-outline uppercase mt-2 tracking-widest">Siguiente parada: El asfalto</p>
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

      {/* Blocking Behavior Policy Modal */}
      <BehaviorPolicyModal 
        isOpen={showBlockingModal} 
        isBlocking={true}
        onAccept={handleAcceptTerms} 
      />
    </div>
  )
}
