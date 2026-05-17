import { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { supabase } from '../lib/supabase'
import { obtenerEuroActivo, syncExchangeRateWithBCV } from '../lib/exchangeRate'

export default function AdminDashboard() {
  const navigate = useNavigate()
  const [loading, setLoading] = useState(true)
  const [activeView, setActiveView] = useState('fleet') // 'fleet' or 'payments'
  const [fetching, setFetching] = useState(true)
  const [exchangeRate, setExchangeRate] = useState(null)
  const [syncingRate, setSyncingRate] = useState(false)

  // Data States
  const [vehicles, setVehicles] = useState([])
  const [payments, setPayments] = useState([])
  const [filterStatus, setFilterStatus] = useState('todos')
  const [searchTerm, setSearchTerm] = useState('')

  // Stats States
  const [fleetStats, setFleetStats] = useState([])
  const [paymentStats, setPaymentStats] = useState([])

  const fetchData = async () => {
    setFetching(true)
    try {
      const rateData = await obtenerEuroActivo()
      setExchangeRate(rateData)

      // 1. Fetch Fleet Data & Stats
      try {
        const { data: vData } = await supabase
          .from('vehiculos')
          .select('*, clientes(nombre, apellido, correo, telefono), pagos(estatus)')
          .order('created_at', { ascending: false })

        const { count: totalUsers } = await supabase.from('clientes').select('*', { count: 'exact', head: true })

        const vFiltered = vData || []
        setVehicles(vFiltered)

        setFleetStats([
          { label: 'Solicitudes', value: vFiltered.length, icon: 'assignment', color: 'text-primary' },
          { label: 'Usuarios', value: totalUsers || 0, icon: 'group', color: 'text-primary' },
          { label: 'Aprobados', value: vFiltered.filter(v => v.estatus === 'aprobado').length, icon: 'check_circle', color: 'text-primary' },
          { label: 'Rechazados', value: vFiltered.filter(v => v.estatus === 'rechazado').length, icon: 'cancel', color: 'text-error' },
          { label: 'En Espera', value: vFiltered.filter(v => v.estatus === 'pendiente').length, icon: 'hourglass_empty', color: 'text-primary' },
        ])
      } catch (e) { console.error('Error en Flota:', e) }

      // 2. Fetch Payments Data & Stats
      try {
        const { data: pData, error: pError } = await supabase
          .from('pagos')
          .select('*, vehiculos(marca, modelo, placa, clientes(nombre, apellido, telefono))')
          .order('fecha_registro_sistema', { ascending: false }) // Corregido: nombre real de la columna

        if (pError) throw pError

        const pFiltered = pData || []
        setPayments(pFiltered)

        setPaymentStats([
          { label: 'Reportados', value: pFiltered.length, icon: 'payments', color: 'text-primary' },
          { label: 'En Espera', value: pFiltered.filter(p => p.estatus === 'pendiente').length, icon: 'history', color: 'text-primary' },
          { label: 'Aprobados', value: pFiltered.filter(p => p.estatus === 'aprobado').length, icon: 'verified', color: 'text-primary' },
          { label: 'Rechazados', value: pFiltered.filter(p => p.estatus === 'rechazado').length, icon: 'block', color: 'text-error' },
        ])
      } catch (e) {
        console.error('Error en Pagos:', e)
        setPaymentStats([
          { label: 'Error: ' + (e.message || 'Desconocido'), value: '!', icon: 'error', color: 'text-error' }
        ])
      }

    } catch (err) {
      console.error('Error general dashboard:', err)
    } finally {
      setFetching(false)
    }
  }

  useEffect(() => {
    let adminSubscription;
    const checkAdmin = async () => {
      const { data: { user } } = await supabase.auth.getUser()
      if (!user) { navigate('/login-admin'); return }

      const { data: profile } = await supabase.from('clientes').select('is_admin').eq('id', user.id).single()
      if (!profile?.is_admin) {
        await supabase.auth.signOut()
        navigate('/login-admin')
        return
      }
      setLoading(false)
      fetchData()

      // REALTIME SUBSCRIPTION FOR ADMIN
      adminSubscription = supabase
        .channel('admin_realtime_dashboard')
        .on('postgres_changes', { event: '*', schema: 'public', table: 'vehiculos' }, () => {
          console.log('Cambio detectado en vehículos (Admin), refrescando...')
          fetchData()
        })
        .on('postgres_changes', { event: '*', schema: 'public', table: 'pagos' }, () => {
          console.log('Cambio detectado en pagos (Admin), refrescando...')
          fetchData()
        })
        .on('postgres_changes', { event: '*', schema: 'public', table: 'tasas_cambio' }, () => {
          console.log('Cambio detectado en tasa de cambio (Admin), refrescando...')
          fetchData()
        })
        .subscribe()
    }

    checkAdmin()

    return () => {
      if (adminSubscription) supabase.removeChannel(adminSubscription)
    }
  }, [navigate])

  const handleUpdateVehicle = async (id, newStatus) => {
    const { error } = await supabase.from('vehiculos').update({ estatus: newStatus }).eq('id', id)
    if (error) alert(error.message)
    else fetchData()
  }

  const handleUpdatePayment = async (id, newStatus) => {
    let motivo = null
    if (newStatus === 'rechazado') {
      motivo = prompt('Indique el motivo del rechazo del pago:')
      if (!motivo) return
    }

    const { error } = await supabase.from('pagos').update({
      estatus: newStatus,
      motivo_rechazo: motivo
    }).eq('id', id)

    if (error) alert(error.message)
    else fetchData()
  }

  const handleSyncRate = async () => {
    setSyncingRate(true)
    const result = await syncExchangeRateWithBCV()
    if (result.success) {
      alert(`Tasa sincronizada automáticamente: ${result.valor} Bs/EUR`)
      fetchData()
    } else {
      // Fallback manual si la API pública falla o no existe
      const manualRate = prompt(`La API automática está caída o bloqueada.\n\nPor favor, introduce la tasa manual en Bs por Euro (ej. 42.50):`)

      if (manualRate !== null) {
        const parsedRate = parseFloat(manualRate.replace(',', '.'))
        if (!isNaN(parsedRate) && parsedRate > 0) {
          const { error } = await supabase.from('tasas_cambio').insert([
            { moneda: 'EUR', valor: parsedRate, origen: 'MANUAL_FALLBACK' }
          ])

          if (error) {
            alert('Error guardando tasa manual: ' + error.message)
          } else {
            alert('Tasa manual guardada con éxito.')
            fetchData()
          }
        } else {
          alert('Monto inválido. Debe ser un número mayor a 0.')
        }
      }
    }
    setSyncingRate(false)
  }

  const handleLogout = async () => {
    await supabase.auth.signOut()
    window.location.href = '/login-admin'
  }

  const formatWhatsAppNumber = (phone) => {
    if (!phone) return ''
    let cleaned = phone.replace(/\D/g, '')
    if (cleaned.startsWith('0')) {
      cleaned = '58' + cleaned.substring(1)
    }
    if (cleaned.length === 10 && (cleaned.startsWith('412') || cleaned.startsWith('414') || cleaned.startsWith('424') || cleaned.startsWith('416') || cleaned.startsWith('426'))) {
      cleaned = '58' + cleaned
    }
    return cleaned
  }

  const getVehicleWhatsAppLink = (car) => {
    const phone = formatWhatsAppNumber(car.clientes?.telefono)
    if (!phone) return '#'

    const nombre = car.clientes?.nombre || ''
    const apellido = car.clientes?.apellido || ''
    const marca = car.marca || ''
    const modelo = car.modelo || ''
    const anio = car.anio || ''
    const status = car.estatus === 'aprobado' ? 'APROBADO 🏁 para exhibición' : 'RECHAZADO ❌ para exhibición en esta ocasión'

    let text = ''
    if (car.estatus === 'aprobado') {
      text = `Buenas tardes *${nombre} ${apellido}*. Nos comunicamos con usted de parte del equipo de *Top Speed Venezuela* para informarle que su vehículo *${marca} ${modelo} (${anio})* ha sido *${status}*. ¡Felicidades! Puede ingresar a la plataforma para proceder con el proceso de pago y asegurar su participación en el evento.`
    } else {
      text = `Buenas tardes *${nombre} ${apellido}*. Nos comunicamos con usted de parte del equipo de *Top Speed Venezuela* para informarle que, tras la revisión técnica, su vehículo *${marca} ${modelo} (${anio})* no ha podido ser aprobado en esta ocasión para la exhibición. Agradecemos enormemente su interés y registro en nuestro evento.`
    }

    return `https://wa.me/${phone}?text=${encodeURIComponent(text)}`
  }

  const getPaymentWhatsAppLink = (p) => {
    const phone = formatWhatsAppNumber(p.vehiculos?.clientes?.telefono)
    if (!phone) return '#'

    const nombre = p.vehiculos?.clientes?.nombre || ''
    const apellido = p.vehiculos?.clientes?.apellido || ''
    const marca = p.vehiculos?.marca || ''
    const modelo = p.vehiculos?.modelo || ''
    const referencia = p.referencia_pago || ''

    let text = ''
    if (p.estatus === 'aprobado') {
      text = `Buenas tardes *${nombre} ${apellido}*. Nos comunicamos con usted de parte del equipo de *Top Speed Venezuela* para informarle que el pago de su inscripción (Referencia: *${referencia}*) para el vehículo *${marca} ${modelo}* ha sido *APROBADO ✅* con éxito. ¡Su participación está confirmada! Nos vemos en el evento.`
    } else {
      const motivoText = p.motivo_rechazo ? ` Motivo: ${p.motivo_rechazo}.` : ''
      text = `Buenas tardes *${nombre} ${apellido}*. Nos comunicamos con usted de parte del equipo de *Top Speed Venezuela* para informarle que el pago de su inscripción (Referencia: *${referencia}*) para el vehículo *${marca} ${modelo}* ha sido *RECHAZADO ❌*.${motivoText} Por favor, verifique los datos o contáctenos para solventar el inconveniente.`
    }

    return `https://wa.me/${phone}?text=${encodeURIComponent(text)}`
  }

  // Filters Logic
  const filteredVehicles = vehicles.filter(v => {
    const matchesStatus = filterStatus === 'todos' || v.estatus === filterStatus
    const matchesSearch = (v.marca + v.modelo + v.placa + (v.clientes?.nombre || '')).toLowerCase().includes(searchTerm.toLowerCase())
    return matchesStatus && matchesSearch
  })

  const filteredFinalized = vehicles.filter(v => {
    const hasApprovedPayment = v.pagos && v.pagos.some(p => p.estatus === 'aprobado');
    if (v.estatus !== 'aprobado' || !hasApprovedPayment) return false;

    const matchesSearch = (v.marca + v.modelo + v.placa + (v.clientes?.nombre || '')).toLowerCase().includes(searchTerm.toLowerCase())
    return matchesSearch
  })

  const filteredPayments = payments.filter(p => {
    const matchesStatus = filterStatus === 'todos' || p.estatus === filterStatus
    const searchString = `${p.referencia_pago || ''} ${p.vehiculos?.marca || ''} ${p.vehiculos?.placa || ''}`.toLowerCase()
    const matchesSearch = searchString.includes(searchTerm.toLowerCase())
    return matchesStatus && matchesSearch
  })

  if (loading || fetching) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-primary"></div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-background text-on-surface font-grotesk flex flex-col md:flex-row">
      {/* Sidebar */}
      <aside className="hidden md:flex w-80 h-screen bg-surface-container border-r border-outline-variant py-8 px-6 flex-col fixed left-0 top-0 z-50">
        <div className="mb-12">
          <h1 className="font-anybody text-2xl font-black text-primary italic uppercase tracking-tighter">ADMIN CORE</h1>
          <p className="font-mono text-[9px] text-outline uppercase tracking-widest mt-1 tracking-tighter">Control Center v2.0</p>
        </div>

        <nav className="flex-1 space-y-4">
          <button
            onClick={() => { setActiveView('fleet'); setFilterStatus('todos'); }}
            className={`w-full flex items-center gap-3 px-4 py-3 font-anybody uppercase italic text-xs font-bold transition-all border-l-4 ${activeView === 'fleet' ? 'bg-primary/10 border-primary text-primary' : 'border-transparent text-outline hover:bg-white/5'}`}
          >
            <span className="material-symbols-outlined text-xl">garage</span>
            Gestión de Flota
          </button>

          <button
            onClick={() => { setActiveView('payments'); setFilterStatus('todos'); }}
            className={`w-full flex items-center gap-3 px-4 py-3 font-anybody uppercase italic text-xs font-bold transition-all border-l-4 ${activeView === 'payments' ? 'bg-primary/10 border-primary text-primary' : 'border-transparent text-outline hover:bg-white/5'}`}
          >
            <span className="material-symbols-outlined text-xl">payments</span>
            Gestión de Pagos
          </button>

          <button
            onClick={() => { setActiveView('finalized'); setFilterStatus('todos'); }}
            className={`w-full flex items-center gap-3 px-4 py-3 font-anybody uppercase italic text-xs font-bold transition-all border-l-4 ${activeView === 'finalized' ? 'bg-primary/10 border-primary text-primary' : 'border-transparent text-outline hover:bg-white/5'}`}
          >
            <span className="material-symbols-outlined text-xl">done_all</span>
            Inscripciones Finalizadas
          </button>
        </nav>

        {/* Widget Tasa de Cambio */}
        <div className="mt-8 mb-4 p-4 border border-primary/20 bg-primary/5 rounded">
          <p className="font-mono text-[10px] text-primary uppercase mb-2">Tasa Oficial EUR (BCV)</p>
          <div className="flex items-center justify-between mb-3">
            <span className="font-anybody text-lg font-black text-white">
              {exchangeRate ? `${exchangeRate.valor} Bs.` : '---'}
            </span>
            <span className="material-symbols-outlined text-outline text-sm">euro</span>
          </div>
          <button
            onClick={handleSyncRate}
            disabled={syncingRate}
            className="w-full flex items-center justify-center gap-2 bg-surface-container-high border border-outline-variant py-2 text-xs font-anybody uppercase hover:text-primary hover:border-primary transition-all disabled:opacity-50"
          >
            <span className={`material-symbols-outlined text-[14px] ${syncingRate ? 'animate-spin' : ''}`}>sync</span>
            {syncingRate ? 'Sincronizando...' : 'Actualizar'}
          </button>
          <button
            onClick={async () => {
              const manualRate = prompt('Introduce la tasa manual en Bs por Euro (ej. 42.50):');
              if (manualRate !== null) {
                const parsedRate = parseFloat(manualRate.replace(',', '.'));
                if (!isNaN(parsedRate) && parsedRate > 0) {
                  const today = new Date().toISOString().split('T')[0];
                  const { error } = await supabase.from('tasas_cambio').upsert([
                    {
                      moneda: 'EUR',
                      valor: parsedRate,
                      origen: 'BCV', // Guardamos como BCV para que funcione en el fin de semana también
                      fecha_vigencia: today
                    }
                  ], { onConflict: 'moneda, fecha_vigencia' });

                  if (error) alert('Error guardando tasa manual: ' + error.message);
                  else { alert('Tasa manual guardada con éxito.'); fetchData(); }
                } else alert('Monto inválido.');
              }
            }}
            className="w-full mt-2 flex items-center justify-center gap-2 bg-surface-container-high border border-outline-variant py-2 text-xs font-anybody uppercase hover:text-primary hover:border-primary transition-all"
          >
            <span className="material-symbols-outlined text-[14px]">edit</span>
            Tasa Manual
          </button>
          {exchangeRate && (
            <p className="font-mono text-[8px] text-outline mt-2 opacity-60">
              Vigencia: {exchangeRate.fecha_vigencia || new Date(exchangeRate.fecha_actualizacion).toLocaleDateString()}
            </p>
          )}
        </div>

        <button onClick={handleLogout} className="mt-auto flex items-center gap-3 text-error hover:bg-error/10 p-4 transition-all uppercase font-anybody italic font-bold text-xs">
          <span className="material-symbols-outlined">logout</span> Cerrar Sesión
        </button>
      </aside>

      {/* Main Area */}
      <main className="flex-1 md:ml-80 p-6 md:p-12 pb-28 md:pb-12">
        <header className="mb-12 flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div>
            <h2 className="font-anybody text-4xl md:text-5xl font-black italic uppercase tracking-tighter">
              {activeView === 'fleet' ? 'Gestión de' : activeView === 'payments' ? 'Validación de' : 'Inscripciones'} <span className="text-primary text-neon">{activeView === 'fleet' ? 'Flota' : activeView === 'payments' ? 'Pagos' : 'Finalizadas'}</span>
            </h2>
            <div className="h-1 w-24 bg-primary mt-4"></div>
          </div>

          <div className="flex flex-col md:flex-row gap-4">
            <input
              type="text"
              placeholder="Buscar..."
              className="bg-surface-container-high border border-outline-variant px-4 py-2 font-anybody italic text-xs outline-none focus:border-primary"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
            {activeView !== 'finalized' && (
              <select
                className="bg-surface-container-high border border-outline-variant px-4 py-2 font-anybody italic text-xs outline-none"
                value={filterStatus}
                onChange={(e) => setFilterStatus(e.target.value)}
              >
                <option value="todos">Todos los Estados</option>
                <option value="pendiente">En Revisión</option>
                <option value="aprobado">Aprobados</option>
                <option value="rechazado">Rechazados</option>
              </select>
            )}
          </div>
        </header>

        {/* Dynamic Stats */}
        <section className="grid grid-cols-2 lg:grid-cols-5 gap-4 mb-12">
          {(activeView === 'fleet' ? fleetStats : activeView === 'payments' ? paymentStats : [
            { label: 'Finalizadas', value: filteredFinalized.length, icon: 'done_all', color: 'text-primary' }
          ]).map(stat => (
            <div key={stat.label} className="bg-surface-container-low border border-white/5 p-5">
              <span className="font-mono text-[8px] text-outline uppercase tracking-widest block mb-2">{stat.label}</span>
              <p className={`font-anybody text-2xl font-black italic ${stat.color}`}>{stat.value}</p>
            </div>
          ))}
        </section>

        <div className="space-y-6">
          {activeView === 'fleet' || activeView === 'finalized' ? (
            <div className="grid grid-cols-1 xl:grid-cols-2 gap-6">
              {(activeView === 'finalized' ? filteredFinalized : filteredVehicles).map(car => (
                <div key={car.id} className="bg-surface-container-lowest border border-outline-variant p-6 flex flex-col lg:flex-row gap-6 group">
                  <div className="w-full lg:w-40 space-y-2">
                    <a href={car.foto_frontal_url} target="_blank" rel="noreferrer" className="block h-24 w-full relative overflow-hidden border border-white/10 cursor-pointer group/img">
                      <img src={car.foto_frontal_url} className="h-full w-full object-cover transition-all" alt="front" />
                      <div className="absolute inset-0 flex items-center justify-center bg-black/40 opacity-0 group-hover/img:opacity-100 transition-opacity">
                        <span className="material-symbols-outlined text-white text-sm">zoom_in</span>
                      </div>
                    </a>
                    <a href={car.foto_trasera_url} target="_blank" rel="noreferrer" className="block h-24 w-full relative overflow-hidden border border-white/10 cursor-pointer group/img">
                      <img src={car.foto_trasera_url} className="h-full w-full object-cover transition-all" alt="rear" />
                      <div className="absolute inset-0 flex items-center justify-center bg-black/40 opacity-0 group-hover/img:opacity-100 transition-opacity">
                        <span className="material-symbols-outlined text-white text-sm">zoom_in</span>
                      </div>
                    </a>
                  </div>
                  <div className="flex-1">
                    <div className="flex flex-col gap-2 mb-4">
                      <div className="flex justify-between items-center">
                        <h3 className="font-anybody text-xl font-black italic uppercase leading-tight">{car.marca} {car.modelo}<br /><span className="text-primary text-xs font-mono not-italic font-normal">[{car.placa}]</span></h3>
                      </div>
                      {/* Estatus Vehículo */}
                      <div className={`flex items-center gap-2 px-3 py-2 text-[9px] font-bold uppercase border ${car.estatus === 'aprobado' ? 'border-green-500/40 text-green-400 bg-green-900/20' :
                          car.estatus === 'rechazado' ? 'border-error/40 text-error bg-error/10' :
                            'border-orange-400/40 text-orange-400 bg-orange-900/20'
                        }`}>
                        <span className="material-symbols-outlined text-[14px]">{car.estatus === 'aprobado' ? 'verified' : car.estatus === 'rechazado' ? 'cancel' : 'pending'}</span>
                        <span>Vehículo: {car.estatus === 'pendiente' ? 'EN REVISIÓN' : car.estatus.toUpperCase()}</span>
                      </div>
                      {/* Estatus Pago */}
                      {(() => {
                        const hasApprovedPay = car.pagos && car.pagos.some(p => p.estatus === 'aprobado');
                        const hasPendingPay = car.pagos && car.pagos.some(p => p.estatus === 'pendiente');
                        const hasRejectedPay = car.pagos && car.pagos.some(p => p.estatus === 'rechazado');
                        const payLabel = hasApprovedPay ? 'APROBADO' : hasPendingPay ? 'EN REVISIÓN' : hasRejectedPay ? 'RECHAZADO' : 'SIN PAGO';
                        const payColor = hasApprovedPay ? 'border-green-500/40 text-green-400 bg-green-900/20' : hasPendingPay ? 'border-yellow-500/40 text-yellow-400 bg-yellow-900/20' : hasRejectedPay ? 'border-error/40 text-error bg-error/10' : 'border-neutral-500/40 text-neutral-400 bg-neutral-800/30';
                        const payIcon = hasApprovedPay ? 'paid' : hasPendingPay ? 'schedule' : hasRejectedPay ? 'money_off' : 'credit_card_off';
                        return (
                          <div className={`flex items-center gap-2 px-3 py-2 text-[9px] font-bold uppercase border ${payColor}`}>
                            <span className="material-symbols-outlined text-[14px]">{payIcon}</span>
                            <span>Pago: {payLabel}</span>
                          </div>
                        );
                      })()}
                    </div>
                    <div className="text-[10px] font-mono text-outline mb-6">
                      <p className="text-white">{car.clientes?.nombre} {car.clientes?.apellido}</p>
                      <p>{car.clientes?.telefono}</p>
                      <p className="text-primary mt-1 uppercase font-bold italic">{car.tipo_vehiculo}</p>
                    </div>
                    <div className="flex gap-2">
                      {activeView === 'finalized' ? (
                        <div className="flex flex-col gap-2 w-full">
                          <div className="w-full bg-green-900/30 border border-green-500/50 text-green-400 py-2 text-center font-anybody italic font-bold uppercase text-[10px]">
                            INSCRIPCIÓN COMPLETADA
                          </div>
                          <a
                            href={getVehicleWhatsAppLink(car)}
                            target="_blank"
                            rel="noreferrer"
                            className="w-full flex items-center justify-center gap-1.5 bg-green-500/10 text-green-400 border border-green-500/30 py-2 font-anybody italic font-bold uppercase text-[10px] hover:bg-green-500 hover:text-black transition-all"
                            title="Notificar por WhatsApp"
                          >
                            <span className="material-symbols-outlined text-sm font-normal">chat</span>
                            Enviar Mensaje WA
                          </a>
                        </div>
                      ) : car.estatus === 'pendiente' ? (
                        <>
                          <button onClick={() => handleUpdateVehicle(car.id, 'aprobado')} className="flex-1 bg-primary/20 text-primary border border-primary/40 py-2 font-anybody italic font-bold uppercase text-[10px] hover:bg-primary hover:text-background transition-all">Aprobar</button>
                          <button onClick={() => handleUpdateVehicle(car.id, 'rechazado')} className="flex-1 bg-error/10 text-error border border-error/40 py-2 font-anybody italic font-bold uppercase text-[10px] hover:bg-error hover:text-white transition-all">Rechazar</button>
                        </>
                      ) : (
                        <div className="flex gap-2 w-full">
                          <button onClick={() => handleUpdateVehicle(car.id, 'pendiente')} className="flex-1 border border-outline-variant text-outline py-2 font-mono text-[9px] uppercase hover:border-primary hover:text-primary transition-all">Re-evaluar</button>
                          <a
                            href={getVehicleWhatsAppLink(car)}
                            target="_blank"
                            rel="noreferrer"
                            className="flex-1 flex items-center justify-center gap-1.5 bg-green-500/10 text-green-400 border border-green-500/30 py-2 font-anybody italic font-bold uppercase text-[10px] hover:bg-green-500 hover:text-black transition-all"
                            title="Notificar por WhatsApp"
                          >
                            <span className="material-symbols-outlined text-sm font-normal">chat</span>
                            Notificar WA
                          </a>
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="border-b border-outline-variant font-mono text-[10px] text-outline uppercase tracking-widest">
                    <th className="pb-4 pr-4">Comprobante</th>
                    <th className="pb-4 px-4">Referencia / Vehículo</th>
                    <th className="pb-4 px-4">Propietario</th>
                    <th className="pb-4 px-4 text-right">Monto</th>
                    <th className="pb-4 px-4 text-right">Tasa</th>
                    <th className="pb-4 pl-4 text-right">Acciones</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-white/5">
                  {filteredPayments.map(p => (
                    <tr key={p.id} className="group hover:bg-white/[0.02] transition-all">
                      <td className="py-4 pr-4">
                        <a href={p.comprobante_url} target="_blank" rel="noreferrer" className="block w-20 h-12 bg-black overflow-hidden border border-white/10 relative">
                          <img src={p.comprobante_url} className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all" alt="receipt" />
                          <div className="absolute inset-0 flex items-center justify-center bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity">
                            <span className="material-symbols-outlined text-white text-xs">zoom_in</span>
                          </div>
                        </a>
                      </td>
                      <td className="py-4 px-4">
                        <p className="font-anybody font-bold text-xs italic uppercase tracking-tight">{p.referencia_pago}</p>
                        <p className="font-mono text-[10px] text-outline uppercase mt-1">
                          {p.vehiculos ? `${p.vehiculos.marca} ${p.vehiculos.modelo} [${p.vehiculos.placa}]` : 'Cargando datos del vehículo...'}
                        </p>
                      </td>
                      <td className="py-4 px-4">
                        <p className="font-anybody font-bold text-[10px] uppercase">
                          {p.vehiculos?.clientes ? `${p.vehiculos.clientes.nombre} ${p.vehiculos.clientes.apellido}` : 'Buscando propietario...'}
                        </p>
                      </td>
                      <td className="py-4 px-4 text-right">
                        <p className="font-anybody font-black text-primary text-sm italic">{p.monto_pagado} {p.moneda === 'BS' ? 'Bs.' : (p.monto_pagado > 500 ? 'Bs.' : '€')}</p>
                        {p.metodo_pago && (
                          <p className="font-mono text-[8px] text-outline uppercase mt-1">{p.metodo_pago === 'pagomovil' ? 'Pago Móvil' : 'Zelle'}</p>
                        )}
                      </td>
                      <td className="py-4 px-4 text-right">
                        {(p.moneda === 'BS' || (!p.moneda && p.monto_pagado > 500)) ? (
                          <p className="font-mono text-xs text-on-surface-variant">{(p.monto_pagado / 50).toFixed(2)} <span className="text-[8px] text-outline">Bs/€</span></p>
                        ) : (
                          <p className="font-mono text-[9px] text-outline">N/A</p>
                        )}
                      </td>
                      <td className="py-4 pl-4 text-right">
                        <div className="flex justify-end gap-2">
                          {p.estatus === 'pendiente' ? (
                            <>
                              <button onClick={() => handleUpdatePayment(p.id, 'aprobado')} className="w-8 h-8 flex items-center justify-center bg-primary/20 text-primary border border-primary/40 hover:bg-primary hover:text-background transition-all"><span className="material-symbols-outlined text-sm">done</span></button>
                              <button onClick={() => handleUpdatePayment(p.id, 'rechazado')} className="w-8 h-8 flex items-center justify-center bg-error/10 text-error border border-error/40 hover:bg-error hover:text-white transition-all"><span className="material-symbols-outlined text-sm">close</span></button>
                            </>
                          ) : (
                            <div className="flex items-center gap-3 justify-end text-right">
                              <div>
                                <span className={`px-2 py-1 text-[8px] font-bold uppercase border ${p.estatus === 'aprobado' ? 'border-primary text-primary' : 'border-error text-error'}`}>{p.estatus}</span>
                                {p.estatus === 'rechazado' && p.motivo_rechazo && (
                                  <p className="text-[8px] text-error mt-1 italic max-w-[150px] truncate" title={p.motivo_rechazo}>Motivo: {p.motivo_rechazo}</p>
                                )}
                              </div>
                              <a
                                href={getPaymentWhatsAppLink(p)}
                                target="_blank"
                                rel="noreferrer"
                                className="w-8 h-8 flex items-center justify-center bg-green-500/10 text-green-400 border border-green-500/30 hover:bg-green-500 hover:text-black transition-all"
                                title="Notificar por WhatsApp"
                              >
                                <span className="material-symbols-outlined text-sm">chat</span>
                              </a>
                            </div>
                          )}
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
              {filteredPayments.length === 0 && (
                <div className="p-12 text-center border border-dashed border-outline-variant mt-6">
                  <p className="font-mono text-[10px] text-outline uppercase tracking-widest">No se encontraron pagos con estos filtros</p>
                </div>
              )}
            </div>
          )}
        </div>
      </main>

      {/* ─── Mobile Bottom Nav (Admin) ─── */}
      <nav className="md:hidden fixed bottom-0 left-0 w-full z-50 rounded-t-2xl
        bg-surface-container-lowest/95 backdrop-blur-lg
        border-t border-outline-variant/20 shadow-[0_-4px_20px_rgba(0,0,0,0.5)]
        flex justify-around items-center px-2 pb-2 pt-2">
        <button
          onClick={() => { setActiveView('fleet'); setFilterStatus('todos'); }}
          className={`flex flex-col items-center justify-center gap-0.5 px-3 py-1 rounded-xl
            transition-all duration-150 scale-90
            ${activeView === 'fleet'
              ? 'text-primary bg-primary/10'
              : 'text-on-surface-variant hover:text-primary hover:bg-surface-variant/40'}`}
        >
          <span className="material-symbols-outlined text-[22px]">garage</span>
          <span className="font-mono text-[9px] tracking-wider">Flota</span>
        </button>
        <button
          onClick={() => { setActiveView('payments'); setFilterStatus('todos'); }}
          className={`flex flex-col items-center justify-center gap-0.5 px-3 py-1 rounded-xl
            transition-all duration-150 scale-90
            ${activeView === 'payments'
              ? 'text-primary bg-primary/10'
              : 'text-on-surface-variant hover:text-primary hover:bg-surface-variant/40'}`}
        >
          <span className="material-symbols-outlined text-[22px]">payments</span>
          <span className="font-mono text-[9px] tracking-wider">Pagos</span>
        </button>
        <button
          onClick={() => { setActiveView('finalized'); setFilterStatus('todos'); }}
          className={`flex flex-col items-center justify-center gap-0.5 px-3 py-1 rounded-xl
            transition-all duration-150 scale-90
            ${activeView === 'finalized'
              ? 'text-primary bg-primary/10'
              : 'text-on-surface-variant hover:text-primary hover:bg-surface-variant/40'}`}
        >
          <span className="material-symbols-outlined text-[22px]">done_all</span>
          <span className="font-mono text-[9px] tracking-wider">Completas</span>
        </button>
        <button
          onClick={handleLogout}
          className="flex flex-col items-center justify-center gap-0.5 px-3 py-1 rounded-xl
            transition-all duration-150 scale-90 text-error hover:bg-error/10"
        >
          <span className="material-symbols-outlined text-[22px]">logout</span>
          <span className="font-mono text-[9px] tracking-wider">Salir</span>
        </button>
      </nav>
    </div>
  )
}
