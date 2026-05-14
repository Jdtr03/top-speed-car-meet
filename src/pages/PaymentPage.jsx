import { useState, useEffect } from 'react'
import { useNavigate, useLocation } from 'react-router-dom'
import Navbar from '../components/Navbar'
import { supabase } from '../lib/supabase'

export default function PaymentPage() {
  const navigate = useNavigate()
  const location = useLocation()
  const queryParams = new URLSearchParams(location.search)
  const preSelectedVehicleId = queryParams.get('vehicleId')

  const [loading, setLoading] = useState(false)
  const [submitted, setSubmitted] = useState(false)
  const [vehicles, setVehicles] = useState([])
  const [selectedVehicle, setSelectedVehicle] = useState(null)
  const [comprobanteFile, setComprobanteFile] = useState(null)
  const [preview, setPreview] = useState(null)
  const [refNumber, setRefNumber] = useState('')

  useEffect(() => {
    const fetchVehicles = async () => {
      const { data: { user } } = await supabase.auth.getUser()
      if (!user) {
        navigate('/login-participant')
        return
      }

      const { data, error } = await supabase
        .from('vehiculos')
        .select('*')
        .eq('cliente_id', user.id)

      if (error) {
        console.error('Error fetching vehicles:', error)
      } else {
        setVehicles(data || [])
        if (preSelectedVehicleId) {
          const found = data.find(v => v.id === preSelectedVehicleId)
          if (found) setSelectedVehicle(found)
        } else if (data.length > 0) {
          setSelectedVehicle(data[0])
        }
      }
    }

    fetchVehicles()
  }, [navigate, preSelectedVehicleId])

  const handleFileChange = (e) => {
    const file = e.target.files[0]
    if (file) {
      setComprobanteFile(file)
      setPreview(URL.createObjectURL(file))
    }
  }

  // FUNCIÓN PARA COMPRIMIR Y CONVERTIR A WEBP (Igual que en vehículos)
  const processImage = async (file) => {
    return new Promise((resolve, reject) => {
      const reader = new FileReader()
      reader.readAsDataURL(file)
      reader.onload = (event) => {
        const img = new Image()
        img.src = event.target.result
        img.onload = () => {
          const canvas = document.createElement('canvas')
          const MAX_WIDTH = 1200
          let width = img.width
          let height = img.height

          if (width > MAX_WIDTH) {
            height *= MAX_WIDTH / width
            width = MAX_WIDTH
          }

          canvas.width = width
          canvas.height = height
          const ctx = canvas.getContext('2d')
          ctx.drawImage(img, 0, 0, width, height)
          
          canvas.toBlob((blob) => {
            if (!blob) {
              reject(new Error('Error al procesar la imagen'))
              return
            }
            const optimizedFile = new File([blob], `${file.name.split('.')[0]}.webp`, {
              type: 'image/webp',
              lastModified: Date.now()
            })
            resolve(optimizedFile)
          }, 'image/webp', 0.8)
        }
        img.onerror = reject
      }
      reader.onerror = reject
    })
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    if (!selectedVehicle) {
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
    const monto = parseFloat(formData.get('monto'))
    const fecha = formData.get('fecha')

    try {
      // 1. Optimizar y Subir Comprobante
      const optimizedFile = await processImage(comprobanteFile)
      const fileName = `pay_${Math.random()}_${Date.now()}.webp`
      const filePath = `payments/${fileName}`

      const { error: uploadError } = await supabase.storage
        .from('comprobantes-pago')
        .upload(filePath, optimizedFile)

      if (uploadError) throw uploadError

      const { data: { publicUrl } } = supabase.storage
        .from('comprobantes-pago')
        .getPublicUrl(filePath)

      // 2. Insert Payment Record
      const { error: paymentError } = await supabase
        .from('pagos')
        .insert([
          {
            vehiculo_id: selectedVehicle.id,
            fecha_pago: fecha,
            monto_pago: monto,
            referencia_pago: referencia,
            comprobante_url: publicUrl,
            verificado: false
          }
        ])

      if (paymentError) throw paymentError

      setRefNumber(referencia)
      setSubmitted(true)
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
          {/* Left Column */}
          <div className="lg:col-span-5 space-y-12">
            <section className="border border-white/5 bg-surface-container-low p-6 relative overflow-hidden group">
              <h3 className="font-mono text-[10px] text-outline uppercase mb-4 tracking-widest">Seleccionar Vehículo</h3>
              <select 
                className="w-full bg-surface-container-high border-b-2 border-primary py-3 px-4 font-anybody italic text-sm text-white outline-none mb-6"
                value={selectedVehicle?.id || ''}
                onChange={(e) => setSelectedVehicle(vehicles.find(v => v.id === e.target.value))}
              >
                {vehicles.map(v => (
                  <option key={v.id} value={v.id} className="bg-surface-container-high">
                    {v.marca} {v.modelo} ({v.anio})
                  </option>
                ))}
              </select>

              {selectedVehicle && (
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
                      <span className="font-mono text-[10px] text-outline uppercase">Monto Inscripción</span>
                      <span className="font-anybody text-2xl font-black text-primary text-neon-sm">$50.00</span>
                    </div>
                  </div>
                </div>
              )}
            </section>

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
          <div className="lg:col-span-7">
            {!submitted ? (
              <div className="bg-surface-container-lowest border border-white/5 p-8 md:p-12 shadow-2xl relative">
                <h2 className="font-anybody text-2xl font-black uppercase italic mb-8">Registrar Pago</h2>
                <form onSubmit={handleSubmit} className="space-y-8">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                    <div className="space-y-2 group">
                      <label className="font-mono text-[10px] text-outline uppercase tracking-widest">Fecha de Pago</label>
                      <input name="fecha" className="w-full bg-transparent border-b border-outline-variant focus:border-primary outline-none py-3 font-anybody" type="date" required />
                    </div>
                    <div className="space-y-2 group">
                      <label className="font-mono text-[10px] text-outline uppercase tracking-widest">Referencia</label>
                      <input name="referencia" className="w-full bg-transparent border-b border-outline-variant focus:border-primary outline-none py-3 font-anybody" placeholder="Últimos 6 dígitos" type="text" required />
                    </div>
                    <div className="space-y-2 group">
                      <label className="font-mono text-[10px] text-outline uppercase tracking-widest">Monto ($)</label>
                      <input name="monto" className="w-full bg-transparent border-b border-outline-variant focus:border-primary outline-none py-3 font-anybody" placeholder="50.00" type="number" step="0.01" defaultValue="50.00" required />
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
            ) : (
              <div className="bg-surface-container-lowest border border-primary/20 p-12 text-center shadow-2xl">
                <div className="h-20 w-20 bg-primary/20 rounded-full flex items-center justify-center mx-auto mb-8">
                  <span className="material-symbols-outlined text-primary text-4xl">verified</span>
                </div>
                <h2 className="font-anybody text-3xl font-black uppercase italic mb-4">¡Pago Registrado!</h2>
                <p className="text-on-surface-variant mb-8">Referencia: {refNumber}<br/>Tu pago está siendo verificado por el equipo técnico.</p>
                <button 
                  onClick={() => navigate('/dashboard-user')}
                  className="font-anybody font-bold italic uppercase text-primary hover:underline flex items-center justify-center gap-2 mx-auto"
                >
                  <span className="material-symbols-outlined">arrow_back</span>
                  Volver al Panel
                </button>
              </div>
            )}
          </div>
        </div>
      </main>
    </div>
  )
}
