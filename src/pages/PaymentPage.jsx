import { useState, useEffect } from 'react'
import { useNavigate, useLocation } from 'react-router-dom'
import Navbar from '../components/Navbar'
import { supabase } from '../lib/supabase'
import { getLocalExchangeRate, calculateEquivalent } from '../lib/exchangeRate'
import { optimizeImage } from '../lib/imageOptimizer'

export default function PaymentPage() {
  const navigate = useNavigate()
  const location = useLocation()
  const queryParams = new URLSearchParams(location.search)
  const preSelectedVehicleId = queryParams.get('vehicleId')

  const [loading, setLoading] = useState(false)
  const [submitted, setSubmitted] = useState(false)
  const [vehicles, setVehicles] = useState([])
  const [selectedVehicle, setSelectedVehicle] = useState(null)
  const [payAll, setPayAll] = useState(false)
  const [payments, setPayments] = useState([])
  const [comprobanteFile, setComprobanteFile] = useState(null)
  const [preview, setPreview] = useState(null)
  const [refNumber, setRefNumber] = useState('')
  const [exchangeRate, setExchangeRate] = useState(null)
  const [paymentMethod, setPaymentMethod] = useState('zelle')
  const [manualMonto, setManualMonto] = useState('')
  const [clientProfile, setClientProfile] = useState(null)

  useEffect(() => {
    setManualMonto('') // Obligar al usuario a escribirlo
  }, [paymentMethod])

  const fetchData = async () => {
    try {
      const { data: { user } } = await supabase.auth.getUser()
      if (!user) {
        navigate('/login-participant')
        return
      }

      // Fetch Tasa de Cambio
      const rateData = await getLocalExchangeRate('EUR')
      setExchangeRate(rateData)

      // Fetch Client Profile
      try {
        const { data: profile } = await supabase
          .from('clientes')
          .select('nombre, apellido')
          .eq('id', user.id)
          .single()
        if (profile) {
          setClientProfile(profile)
        }
      } catch (profileErr) {
        console.error('Error al cargar perfil de cliente:', profileErr)
      }

      // 1. Fetch Approved Vehicles
      const { data: vData } = await supabase
        .from('vehiculos')
        .select('*')
        .eq('cliente_id', user.id)
        .eq('estatus', 'aprobado')

      // 2. Fetch Payments (Corregido y con actualización de estado)
      const { data: pData, error: pError } = await supabase
        .from('pagos')
        .select('*, vehiculos(id, marca, modelo, placa, cliente_id)')
        .order('fecha_registro_sistema', { ascending: false })
      
      setPayments(pData || [])

      // 3. Filter vehicles
      const paidVehicleIds = (pData || [])
        .filter(p => p.estatus !== 'rechazado')
        .map(p => p.vehiculo_id)

      const availableVehicles = (vData || []).filter(v => !paidVehicleIds.includes(v.id))
      setVehicles(availableVehicles)

      if (availableVehicles.length > 0) {
        if (preSelectedVehicleId) {
          const found = availableVehicles.find(v => v.id === preSelectedVehicleId)
          setSelectedVehicle(found || availableVehicles[0])
          setPayAll(false)
        } else {
          if (availableVehicles.length > 1) {
            setPayAll(true)
            setSelectedVehicle(null)
          } else {
            setSelectedVehicle(availableVehicles[0])
            setPayAll(false)
          }
        }
      }
    } catch (err) {
      console.error('Error fetching data:', err)
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    fetchData()
  }, [navigate, preSelectedVehicleId])

  const handleFileChange = (e) => {
    const file = e.target.files[0]
    if (file) {
      setComprobanteFile(file)
      setPreview(URL.createObjectURL(file))
    }
  }



  const handleSubmit = async (e) => {
    e.preventDefault()
    if (!selectedVehicle && !payAll) {
      alert('Por favor selecciona un vehículo')
      return
    }
    if (!comprobanteFile) {
      alert('Por favor sube el comprobante de pago')
      return
    }

    setLoading(true)
    const formData = new FormData(e.target)
    const referencia = formData.get('referencia')
    const montoRaw = formData.get('monto')
    const monto = parseFloat(montoRaw.replace(',', '.'))
    const fecha = formData.get('fecha')

    if (isNaN(monto)) {
      alert('El monto calculado no es válido o está cargando. Intente de nuevo en unos segundos.')
      setLoading(false)
      return
    }

    try {
      // 1. Optimizar y Subir Comprobante
      const optimizedFile = await optimizeImage(comprobanteFile, 'receipt')
      
      const cleanString = (str) => {
        if (!str) return ''
        return str
          .normalize("NFD")
          .replace(/[\u0300-\u036f]/g, "") // eliminar acentos
          .replace(/[^a-zA-Z0-9]/g, "_")   // reemplazar especiales con _
          .replace(/_+/g, "_")             // colapsar repetidos
          .replace(/^_+|_+$/g, "")         // quitar de inicio/fin
          .toLowerCase()
      }

      let clientNameStr = 'cliente'
      if (clientProfile) {
        clientNameStr = `${clientProfile.nombre} ${clientProfile.apellido}`
      } else {
        const { data: { user } } = await supabase.auth.getUser()
        if (user) {
          const { data: profile } = await supabase
            .from('clientes')
            .select('nombre, apellido')
            .eq('id', user.id)
            .single()
          if (profile) {
            clientNameStr = `${profile.nombre} ${profile.apellido}`
          }
        }
      }

      const cName = cleanString(clientNameStr)

      let vehicleStr = ''
      if (payAll && vehicles.length > 0) {
        vehicleStr = vehicles.map(v => `${cleanString(v.marca)}_${cleanString(v.modelo)}`).join('_y_')
      } else if (selectedVehicle) {
        vehicleStr = `${cleanString(selectedVehicle.marca)}_${cleanString(selectedVehicle.modelo)}`
      } else {
        vehicleStr = 'vehiculo'
      }

      const fileName = `${cName}_pago_de_${vehicleStr}_${Date.now()}.webp`
      const filePath = `payments/${fileName}`

      const { error: uploadError } = await supabase.storage
        .from('comprobantes-pago')
        .upload(filePath, optimizedFile)

      if (uploadError) throw uploadError

      const { data: { publicUrl } } = supabase.storage
        .from('comprobantes-pago')
        .getPublicUrl(filePath)

      const montoPerVehicle = payAll ? (monto / vehicles.length).toFixed(2) : monto;

      // 2. Prepare Data — Incluimos metodo_pago y moneda para que el admin sepa qué moneda es
      const moneda = paymentMethod === 'zelle' ? 'EUR' : 'BS'
      const paymentRecords = payAll ? vehicles.map((v, index) => ({
        vehiculo_id: v.id,
        fecha_pago: fecha,
        monto_pagado: montoPerVehicle,
        referencia_pago: `${referencia}-V${index + 1}`,
        comprobante_url: publicUrl,
        metodo_pago: paymentMethod,
        moneda: moneda,
        estatus: 'pendiente'
      })) : [
        {
          vehiculo_id: selectedVehicle.id,
          fecha_pago: fecha,
          monto_pagado: monto,
          referencia_pago: referencia,
          comprobante_url: publicUrl,
          metodo_pago: paymentMethod,
          moneda: moneda,
          estatus: 'pendiente'
        }
      ]

      console.log('Enviando datos a Supabase (Tabla: pagos):', paymentRecords)

      const { error: paymentError } = await supabase
        .from('pagos')
        .insert(paymentRecords)

      if (paymentError) {
        console.error('Error detallado de Supabase:', paymentError)
        alert(`ERROR DB: ${paymentError.message}\nDetalle: ${paymentError.details || 'ninguno'}`)
        throw paymentError
      }

      setRefNumber(referencia)
      setSubmitted(true)
      fetchData() // Refresh everything
    } catch (err) {
      alert('Error al registrar pago: ' + err.message)
    } finally {
      setLoading(false)
    }
  }

  const getStatusLabel = (status) => {
    switch (status) {
      case 'aprobado': return 'APROBADO'
      case 'rechazado': return 'RECHAZADO'
      case 'pendiente': return 'EN REVISIÓN'
      default: return 'DESCONOCIDO'
    }
  }

  return (
    <div className="min-h-screen bg-background text-on-surface font-grotesk flex flex-col">
      <Navbar />
      
      <main className="flex-grow pt-32 pb-32 px-6 md:px-16 max-w-7xl mx-auto w-full relative">
        <div className="absolute inset-0 opacity-[0.02] pointer-events-none bg-carbon z-0" />
        
        <div className="mb-16 relative z-10">
          <span className="font-mono text-[10px] tracking-[0.3em] uppercase text-primary mb-2 block">Checkout Process</span>
          <h2 className="font-anybody text-4xl md:text-5xl font-black uppercase italic tracking-tight leading-none">
            Finalizar <span className="text-primary text-neon">Inscripción</span>
          </h2>
          <div className="h-1 w-24 bg-primary mt-4 shadow-glow-blue"></div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 relative z-10">
          {(vehicles.length === 0 && payments.length === 0) ? (
            <div className="lg:col-span-12 bg-surface-container-lowest border border-red-500/20 p-12 text-center shadow-2xl">
              <div className="h-20 w-20 bg-red-500/10 rounded-full flex items-center justify-center mx-auto mb-8">
                <span className="material-symbols-outlined text-red-500 text-4xl">block</span>
              </div>
              <h2 className="font-anybody text-3xl font-black uppercase italic mb-4">Acceso Restringido</h2>
              <p className="text-on-surface-variant mb-8 text-lg">No tiene ningún vehículo <span className="text-primary font-bold">APROBADO</span> pendiente por pagar.<br/>Por favor, espere a que el equipo técnico revise su solicitud.</p>
              <button 
                onClick={() => navigate('/dashboard-user')}
                className="bg-primary text-background font-anybody font-black italic uppercase py-4 px-10 shadow-glow-blue hover:shadow-glow-blue-lg active:scale-95 transition-all clip-corner"
              >
                Volver al Panel
              </button>
            </div>
          ) : (
            <>
              {/* Left Column */}
              <div className="lg:col-span-5 space-y-12">
                {vehicles.length > 0 && (
                  <section className="border border-white/5 bg-surface-container-low p-6 relative overflow-hidden group">
                    <h3 className="font-mono text-[10px] text-outline uppercase mb-4 tracking-widest">Seleccionar Vehículo</h3>
                    <select 
                      className="w-full bg-surface-container-high border-b-2 border-primary py-3 px-4 font-anybody italic text-sm text-white outline-none mb-6"
                      value={payAll ? 'all' : (selectedVehicle?.id || '')}
                      onChange={(e) => {
                        if (e.target.value === 'all') {
                          setPayAll(true)
                          setSelectedVehicle(null)
                        } else {
                          setPayAll(false)
                          setSelectedVehicle(vehicles.find(v => v.id === e.target.value))
                        }
                      }}
                    >
                      {vehicles.length > 1 && (
                        <option value="all" className="bg-primary text-background font-bold uppercase">
                          --- PAGAR TODOS MIS VEHÍCULOS ({vehicles.length}) ---
                        </option>
                      )}
                      {vehicles.map(v => (
                        <option key={v.id} value={v.id} className="bg-surface-container-high">
                          {v.marca} {v.modelo} ({v.anio})
                        </option>
                      ))}
                    </select>

                    {payAll ? (
                      <div className="bg-primary/5 p-6 border border-primary/20 space-y-4">
                        <div className="flex items-center gap-2 text-primary mb-4">
                          <span className="material-symbols-outlined text-sm">inventory_2</span>
                          <h3 className="font-anybody text-sm font-bold italic uppercase tracking-widest">Resumen de Flota ({vehicles.length})</h3>
                        </div>
                        
                        <div className="max-h-48 overflow-y-auto space-y-2 pr-2 custom-scrollbar">
                          {vehicles.map(v => (
                            <div key={v.id} className="flex items-center gap-3 bg-background/40 p-2 border border-white/5">
                              <div className="w-10 h-10 bg-surface-container-high border border-white/10 shrink-0">
                                <img src={v.foto_frontal_url} alt="" className="w-full h-full object-cover" />
                              </div>
                              <div>
                                <p className="font-anybody text-[10px] font-bold uppercase italic leading-none">{v.marca} {v.modelo}</p>
                                <p className="font-mono text-[8px] text-outline uppercase">{v.anio} • 50.00€</p>
                              </div>
                            </div>
                          ))}
                        </div>

                        <div className="flex justify-between items-end border-t border-primary/20 mt-4 pt-4">
                          <div>
                             <span className="font-mono text-[10px] text-outline uppercase text-primary block">Total a Pagar</span>
                             {exchangeRate && (
                               <span className="font-mono text-[9px] text-outline uppercase">Ref BCV: {exchangeRate.valor} Bs/€</span>
                             )}
                          </div>
                          <div className="text-right">
                            <span className="font-anybody text-3xl font-black text-primary text-neon-sm block">{(50 * vehicles.length).toFixed(2)}€</span>
                            {exchangeRate && (
                               <span className="font-mono text-xs text-on-surface-variant font-bold">~ {calculateEquivalent(50 * vehicles.length, exchangeRate.valor).montoBolivares} Bs.</span>
                            )}
                          </div>
                        </div>
                      </div>
                    ) : selectedVehicle && (
                      <div className="flex flex-col md:flex-row gap-6 mt-4">
                        <div className="w-full md:w-32 h-24 bg-surface-container-high border border-white/10 overflow-hidden">
                          <img 
                            alt="Vehicle" 
                            className="w-full h-full object-cover" 
                            src={selectedVehicle.foto_frontal_url || 'https://via.placeholder.com/400x300?text=SIN+FOTO'}
                          />
                        </div>
                        <div className="flex-1">
                          <h3 className="font-anybody text-lg font-bold italic uppercase mb-1">{selectedVehicle.marca} {selectedVehicle.modelo}</h3>
                          <p className="font-mono text-[10px] text-primary uppercase tracking-widest">ESTATUS: {getStatusLabel(selectedVehicle.estatus)}</p>
                          <div className="flex justify-between items-end border-t border-outline-variant/20 mt-4 pt-4">
                            <div>
                               <span className="font-mono text-[10px] text-outline uppercase block">Monto Inscripción</span>
                               {exchangeRate && (
                                 <span className="font-mono text-[9px] text-outline uppercase">Ref BCV: {exchangeRate.valor} Bs/€</span>
                               )}
                            </div>
                            <div className="text-right">
                              <span className="font-anybody text-2xl font-black text-primary text-neon-sm block">50.00€</span>
                              {exchangeRate && (
                                 <span className="font-mono text-xs text-on-surface-variant font-bold">~ {calculateEquivalent(50, exchangeRate.valor).montoBolivares} Bs.</span>
                              )}
                            </div>
                          </div>
                        </div>
                      </div>
                    )}
                  </section>
                )}

                <section className="space-y-6">
                  <h2 className="font-anybody text-xl font-bold uppercase italic border-l-4 border-primary pl-4">Métodos de Pago</h2>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="border border-white/5 p-5 bg-surface-container-lowest">
                      <p className="text-primary font-bold font-mono text-[10px] uppercase mb-2">Pago Móvil</p>
                      <p className="text-xs text-on-surface-variant font-grotesk">Banesco (0134)<br/>RIF: J-50299100-3<br/>Telf: 0412-555-0199</p>
                    </div>
                    <div className="border border-white/5 p-5 bg-surface-container-lowest">
                      <p className="text-primary font-bold font-mono text-[10px] uppercase mb-2">Zelle</p>
                      <p className="text-xs text-on-surface-variant font-grotesk">payments@topspeed.com<br/>Owner: Top Speed Events</p>
                    </div>
                  </div>
                </section>
              </div>

              {/* Right Column */}
              <div className="lg:col-span-7 space-y-12">
                {vehicles.length > 0 && !submitted ? (
                  <div className="bg-surface-container-lowest border border-white/5 p-8 md:p-12 shadow-2xl relative">
                    <h2 className="font-anybody text-2xl font-black uppercase italic mb-8">Registrar Pago</h2>
                    <form onSubmit={handleSubmit} className="space-y-8">
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                        <div className="space-y-2 group col-span-1 md:col-span-2">
                          <label className="font-mono text-[10px] text-outline uppercase tracking-widest">Método de Pago</label>
                          <div className="flex gap-6 mt-2">
                            <label className="flex items-center gap-2 cursor-pointer group/radio">
                              <input 
                                type="radio" 
                                name="metodo" 
                                value="zelle" 
                                checked={paymentMethod === 'zelle'} 
                                onChange={() => setPaymentMethod('zelle')} 
                                className="accent-primary w-4 h-4" 
                              />
                              <span className={`font-anybody italic uppercase text-xs font-bold transition-colors ${paymentMethod === 'zelle' ? 'text-primary' : 'text-outline group-hover/radio:text-white'}`}>Zelle (EUR/USD)</span>
                            </label>
                            <label className="flex items-center gap-2 cursor-pointer group/radio">
                              <input 
                                type="radio" 
                                name="metodo" 
                                value="pagomovil" 
                                checked={paymentMethod === 'pagomovil'} 
                                onChange={() => setPaymentMethod('pagomovil')} 
                                className="accent-primary w-4 h-4" 
                              />
                              <span className={`font-anybody italic uppercase text-xs font-bold transition-colors ${paymentMethod === 'pagomovil' ? 'text-primary' : 'text-outline group-hover/radio:text-white'}`}>Pago Móvil (Bs.)</span>
                            </label>
                          </div>
                        </div>

                        <div className="space-y-2 group">
                          <label className="font-mono text-[10px] text-outline uppercase tracking-widest">Fecha de Pago</label>
                          <input name="fecha" className="w-full bg-transparent border-b border-outline-variant focus:border-primary outline-none py-3 font-anybody" type="date" required max={new Date().toISOString().split('T')[0]} />
                        </div>
                        <div className="space-y-2 group">
                          <label className="font-mono text-[10px] text-outline uppercase tracking-widest">Referencia</label>
                          <input name="referencia" className="w-full bg-transparent border-b border-outline-variant focus:border-primary outline-none py-3 font-anybody" placeholder="Últimos 6 dígitos" type="text" required minLength="4" pattern="[0-9]+" title="Ingrese solo números" />
                        </div>
                        <div className="space-y-2 group col-span-1 md:col-span-2">
                          <label className="font-mono text-[10px] text-outline uppercase tracking-widest">
                            {paymentMethod === 'zelle' ? 'Monto (€)' : 'Monto (Bs.)'}
                          </label>
                          <input 
                            name="monto" 
                            className="w-full bg-transparent border-b border-outline-variant focus:border-primary outline-none py-3 font-anybody text-xl font-bold text-primary placeholder:text-primary/30" 
                            placeholder={
                              paymentMethod === 'zelle' 
                                ? (payAll ? (50 * vehicles.length).toFixed(2) : "50.00")
                                : (exchangeRate ? calculateEquivalent(payAll ? 50 * vehicles.length : 50, exchangeRate.valor)?.montoBolivares || "Monto en Bs." : "Cargando tasa...")
                            }
                            type="text" 
                            value={manualMonto}
                            onChange={(e) => setManualMonto(e.target.value)}
                            required 
                          />
                          {paymentMethod === 'pagomovil' && exchangeRate && (
                            <p className="font-mono text-[9px] text-outline mt-1 uppercase">Calculado a Tasa BCV: {exchangeRate.valor} Bs/€</p>
                          )}
                        </div>
                      </div>

                      <div className="space-y-4">
                        <label className="font-mono text-[10px] text-outline uppercase tracking-widest">Comprobante de Pago (Optimizado)</label>
                        <label className="border-2 border-dashed border-outline-variant hover:border-primary transition-all rounded-lg h-48 flex flex-col items-center justify-center cursor-pointer bg-surface-container-high/20 overflow-hidden">
                          <input type="file" className="hidden" accept="image/*" onChange={handleFileChange} required />
                          {preview ? (
                            <img src={preview} className="w-full h-full object-contain" />
                          ) : (
                            <>
                              <span className="material-symbols-outlined text-4xl text-outline mb-2">upload_file</span>
                              <p className="font-anybody text-xs font-bold uppercase italic">Sube tu comprobante</p>
                            </>
                          )}
                        </label>
                      </div>

                      <button 
                        disabled={loading}
                        className="w-full bg-primary text-background font-anybody font-black italic uppercase py-6 shadow-glow-blue hover:shadow-glow-blue-lg active:scale-95 transition-all clip-corner disabled:opacity-50" 
                        type="submit"
                      >
                        {loading ? 'OPTIMIZANDO...' : 'Confirmar Registro de Pago'}
                      </button>
                    </form>
                  </div>
                ) : submitted ? (
                  <div className="bg-surface-container-lowest border border-primary/20 p-12 text-center shadow-2xl">
                    <div className="h-20 w-20 bg-primary/20 rounded-full flex items-center justify-center mx-auto mb-8">
                      <span className="material-symbols-outlined text-primary text-4xl">verified</span>
                    </div>
                    <h2 className="font-anybody text-3xl font-black uppercase italic mb-4">¡Pago Registrado!</h2>
                    <p className="text-on-surface-variant mb-8">Referencia: {refNumber}<br/>Tu pago está siendo verificado por el equipo técnico.</p>
                    <button 
                      onClick={() => setSubmitted(false)}
                      className="font-anybody font-bold italic uppercase text-primary hover:underline flex items-center justify-center gap-2 mx-auto"
                    >
                      <span className="material-symbols-outlined">add</span>
                      Registrar otro pago
                    </button>
                  </div>
                ) : (
                   <div className="bg-surface-container-low/50 border border-white/5 p-8 text-center">
                    <p className="text-sm text-outline uppercase font-mono tracking-widest">No hay más vehículos pendientes por pagar</p>
                  </div>
                )}

                {/* Historial de Pagos Section */}
                <section className="mt-12 space-y-6">
                  <h2 className="font-anybody text-xl font-bold uppercase italic border-l-4 border-primary pl-4">Historial de Pagos</h2>
                  <div className="space-y-4">
                    {payments.length === 0 ? (
                      <div className="p-8 border border-white/5 bg-surface-container-low text-center">
                        <p className="text-sm text-outline uppercase font-mono tracking-widest">No hay pagos registrados aún</p>
                      </div>
                    ) : (
                      payments.map(p => (
                        <div key={p.id} className="flex flex-col md:flex-row items-start md:items-center justify-between p-4 border border-white/5 bg-surface-container-low hover:bg-surface-container-high transition-colors gap-4">
                          <div className="flex items-center gap-4">
                            <div className={`w-2 h-10 ${p.estatus === 'aprobado' ? 'bg-primary' : p.estatus === 'rechazado' ? 'bg-error' : 'bg-outline'} shrink-0`} />
                            <div>
                              <h4 className="font-anybody font-bold text-sm uppercase italic">
                                {p.vehiculos?.marca} {p.vehiculos?.modelo} 
                                <span className="ml-2 text-[10px] text-outline font-mono not-italic font-normal">[{p.vehiculos?.placa}]</span>
                              </h4>
                              <p className="font-mono text-[10px] text-outline uppercase tracking-wider">Ref: {p.referencia_pago} • {p.monto_pagado} {p.moneda === 'BS' ? 'Bs.' : '€'}</p>
                            </div>
                          </div>
                          
                          <div className="flex items-center gap-6 w-full md:w-auto justify-between md:justify-end">
                            <div className="text-right">
                              <p className="font-mono text-[8px] text-outline uppercase mb-1">Estatus</p>
                              <span className={`px-3 py-1 font-anybody italic text-[10px] font-bold uppercase tracking-widest border ${
                                p.estatus === 'aprobado' ? 'border-primary text-primary bg-primary/5' : 
                                p.estatus === 'rechazado' ? 'border-error text-error bg-error/5' : 
                                'border-outline text-outline bg-white/5'
                              }`}>
                                {p.estatus === 'pendiente' ? 'En Revisión' : p.estatus}
                              </span>
                            </div>
                            <a href={p.comprobante_url} target="_blank" rel="noreferrer" className="w-10 h-10 flex items-center justify-center bg-white/5 hover:bg-primary/20 transition-colors border border-white/10 group">
                              <span className="material-symbols-outlined text-sm text-outline group-hover:text-primary">visibility</span>
                            </a>
                          </div>
                        </div>
                      ))
                    )}
                  </div>
                </section>
              </div>
            </>
          )}
        </div>
      </main>
    </div>
  )
}
