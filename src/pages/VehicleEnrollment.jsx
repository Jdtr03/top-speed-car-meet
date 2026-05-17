import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import Navbar from '../components/Navbar'
import Footer from '../components/Footer'
import { supabase } from '../lib/supabase'
import { optimizeImage } from '../lib/imageOptimizer'

export default function VehicleEnrollment() {
  const navigate = useNavigate()
  const [loading, setLoading] = useState(false)
  const [userId, setUserId] = useState(null)
  const [clientProfile, setClientProfile] = useState(null)
  const [error, setError] = useState(null)
  const [images, setImages] = useState({
    front: null,
    rear: null
  })
  const [previews, setPreviews] = useState({
    front: null,
    rear: null
  })

  useEffect(() => {
    const checkUser = async () => {
      const { data: { user } } = await supabase.auth.getUser()
      if (!user) {
        navigate('/login-participant')
      } else {
        setUserId(user.id)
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
          console.error('Error al obtener perfil del cliente:', profileErr)
        }
      }
    }
    checkUser()
  }, [navigate])

  const handleFileChange = (e, type) => {
    const file = e.target.files[0]
    if (file) {
      setImages(prev => ({ ...prev, [type]: file }))
      setPreviews(prev => ({ ...prev, [type]: URL.createObjectURL(file) }))
    }
  }



  const uploadImage = async (file, path, clientName, marca, modelo) => {
    try {
      // PROCESAMOS LA IMAGEN CON EL OPTIMIZADOR COMPARTIDO
      const optimizedFile = await optimizeImage(file, 'vehicle')
      
      const cleanString = (str) => {
        if (!str) return ''
        return str
          .normalize("NFD")
          .replace(/[\u0300-\u036f]/g, "") // eliminar acentos
          .replace(/[^a-zA-Z0-9]/g, "_")   // reemplazar caracteres especiales y espacios por _
          .toLowerCase()
      }

      const cName = clientName ? cleanString(clientName) : 'cliente'
      const cMarca = marca ? cleanString(marca) : 'marca'
      const cModelo = modelo ? cleanString(modelo) : 'modelo'
      
      const fileName = `${cName}_${cMarca}_${cModelo}_${path}_${Date.now()}.webp`
      const filePath = `${path}/${fileName}`

      const { error: uploadError } = await supabase.storage
        .from('fotos-vehiculos')
        .upload(filePath, optimizedFile)

      if (uploadError) throw uploadError

      const { data: { publicUrl } } = supabase.storage
        .from('fotos-vehiculos')
        .getPublicUrl(filePath)

      return publicUrl
    } catch (err) {
      console.error('Error al optimizar/subir imagen:', err)
      throw new Error('No se pudo procesar la imagen. Intenta con otra.')
    }
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setLoading(true)
    setError(null)

    const formData = new FormData(e.target)
    const placa = formData.get('placa').trim().toUpperCase()
    const marca = formData.get('marca').trim().toUpperCase()
    const modelo = formData.get('modelo').trim().toUpperCase()
    const anio = parseInt(formData.get('anio'))
    const tipo_vehiculo = formData.get('tipo_vehiculo')
    const cilindraje = formData.get('cilindraje').trim()

    try {
      // 1. Verificación de duplicados
      const { data: existingVehicle } = await supabase
        .from('vehiculos')
        .select('placa')
        .eq('placa', placa)
        .maybeSingle()

      if (existingVehicle) {
        throw new Error('Este vehículo con placa ' + placa + ' ya está registrado.')
      }

      // Obtener nombre del cliente (con fallback en caso de que no haya cargado a tiempo en el state)
      let clientNameStr = 'cliente'
      if (clientProfile) {
        clientNameStr = `${clientProfile.nombre} ${clientProfile.apellido}`
      } else {
        const { data: profile } = await supabase
          .from('clientes')
          .select('nombre, apellido')
          .eq('id', userId)
          .single()
        if (profile) {
          clientNameStr = `${profile.nombre} ${profile.apellido}`
        }
      }

      // 2. Subida optimizada
      let frontUrl = null
      let rearUrl = null

      if (images.front) frontUrl = await uploadImage(images.front, 'front', clientNameStr, marca, modelo)
      if (images.rear) rearUrl = await uploadImage(images.rear, 'rear', clientNameStr, marca, modelo)

      // 3. Inserción
      const { error: insertError } = await supabase
        .from('vehiculos')
        .insert([
          {
            cliente_id: userId,
            placa,
            marca,
            modelo,
            anio,
            tipo_vehiculo,
            cilindraje,
            foto_frontal_url: frontUrl,
            foto_trasera_url: rearUrl,
            estatus: 'pendiente'
          }
        ])

      if (insertError) throw insertError

      alert('¡Registro exitoso! Imagen optimizada correctamente.')
      navigate('/dashboard-user')
    } catch (err) {
      setError(err.message)
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="min-h-screen flex flex-col bg-background">
      <Navbar />
      <main className="flex-grow max-w-5xl mx-auto w-full px-4 pt-32 pb-24 relative">
        <div className="absolute inset-0 opacity-[0.02] pointer-events-none bg-carbon z-0" />
        
        <div className="mb-12 text-center md:text-left relative z-10">
          <h1 className="font-anybody font-black italic tracking-tighter uppercase text-4xl md:text-5xl leading-none mb-3">
            Inscripción de <span className="text-primary text-neon">Vehículo</span>
          </h1>
          <p className="text-on-surface-variant max-w-xl font-grotesk text-body-md opacity-80">
            Ahora con carga de fotos optimizada para un mejor rendimiento.
          </p>
        </div>

        {error && (
          <div className="mb-8 bg-error/10 border border-error/20 p-6 text-error font-mono text-[11px] uppercase tracking-widest text-center leading-relaxed relative z-20">
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-8 relative z-10">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="bg-surface-container-low border border-white/5 p-8 relative overflow-hidden group shadow-xl">
              <h3 className="font-mono text-[11px] text-primary mb-8 flex items-center gap-2 uppercase tracking-[0.2em] font-black">
                <span className="material-symbols-outlined text-base">minor_crash</span>
                Especificaciones Técnicas
              </h3>
              
              <div className="space-y-8">
                <div className="group">
                  <label className="block font-mono text-[10px] text-primary mb-1 uppercase tracking-widest font-black">Placa / Matrícula</label>
                  <input name="placa" className="w-full bg-transparent border-b-2 border-primary focus:border-neon focus:ring-0 transition-all py-3 text-on-surface placeholder:text-outline/40 font-anybody italic font-bold text-xl outline-none" placeholder="ABC-123" type="text" required pattern="[A-Za-z0-9-]+" title="Solo letras, números y guiones" />
                </div>
                <div className="group">
                  <label className="block font-mono text-[10px] text-on-surface-variant mb-1 uppercase tracking-widest group-focus-within:text-primary transition-colors">Marca</label>
                  <input name="marca" className="w-full bg-transparent border-b-2 border-outline-variant focus:border-primary focus:ring-0 transition-all py-3 text-on-surface placeholder:text-outline/40 font-grotesk outline-none uppercase" placeholder="Ej. NISSAN" type="text" required minLength="2" maxLength="30" />
                </div>
                <div className="group">
                  <label className="block font-mono text-[10px] text-on-surface-variant mb-1 uppercase tracking-widest group-focus-within:text-primary transition-colors">Modelo</label>
                  <input name="modelo" className="w-full bg-transparent border-b-2 border-outline-variant focus:border-primary focus:ring-0 transition-all py-3 text-on-surface placeholder:text-outline/40 font-grotesk outline-none uppercase" placeholder="Ej. GT-R" type="text" required minLength="2" maxLength="30" />
                </div>
                <div className="grid grid-cols-2 gap-6">
                  <div className="group">
                    <label className="block font-mono text-[10px] text-on-surface-variant mb-1 uppercase tracking-widest group-focus-within:text-primary transition-colors">Año</label>
                    <input name="anio" className="w-full bg-transparent border-b-2 border-outline-variant focus:border-primary focus:ring-0 transition-all py-3 text-on-surface placeholder:text-outline/40 font-grotesk outline-none" placeholder="1999" type="number" required min="1900" max="2026" />
                  </div>
                  <div className="group">
                    <label className="block font-mono text-[10px] text-on-surface-variant mb-1 uppercase tracking-widest group-focus-within:text-primary transition-colors">Cilindraje</label>
                    <input name="cilindraje" className="w-full bg-transparent border-b-2 border-outline-variant focus:border-primary focus:ring-0 transition-all py-3 text-on-surface placeholder:text-outline/40 font-grotesk outline-none" placeholder="Ej. 2.6L" type="text" maxLength="20" />
                  </div>
                </div>
                <div className="group">
                  <label className="block font-mono text-[10px] text-on-surface-variant mb-1 uppercase tracking-widest group-focus-within:text-primary transition-colors">Categoría</label>
                  <select name="tipo_vehiculo" className="w-full bg-transparent border-b-2 border-outline-variant focus:border-primary focus:ring-0 transition-all py-3 text-on-surface appearance-none font-grotesk cursor-pointer outline-none">
                    <option className="bg-surface-container" value="JDM (Japanese Domestic Market)">JDM (Japanese Domestic Market)</option>
                    <option className="bg-surface-container" value="Muscle Car">Muscle Car</option>
                    <option className="bg-surface-container" value="Euro Car">Euro Car</option>
                    <option className="bg-surface-container" value="American Classics">American Classics</option>
                    <option className="bg-surface-container" value="Off-Road / 4x4">Off-Road / 4x4</option>
                    <option className="bg-surface-container" value="Supercars / Exóticos">Supercars / Exóticos</option>
                    <option className="bg-surface-container" value="Hot Rods">Hot Rods</option>
                  </select>
                </div>
              </div>
            </div>

            <div className="bg-surface-container-low border border-white/5 p-8 relative overflow-hidden group shadow-xl">
              <h3 className="font-mono text-[11px] text-primary mb-8 flex items-center gap-2 uppercase tracking-[0.2em] font-black">
                <span className="material-symbols-outlined text-base">photo_camera</span>
                Galería Optimizada (WebP)
              </h3>
              
              <div className="space-y-6">
                <div className="space-y-4">
                  <label className="font-mono text-[10px] tracking-widest uppercase text-on-surface-variant">Foto Frontal</label>
                  <label className="relative border-2 border-dashed border-outline-variant hover:border-primary transition-all rounded-lg h-40 flex flex-col items-center justify-center text-center gap-2 group cursor-pointer bg-surface-container-high/20 overflow-hidden">
                    <input type="file" className="hidden" accept="image/*" onChange={(e) => handleFileChange(e, 'front')} required />
                    {previews.front ? (
                      <img src={previews.front} className="absolute inset-0 w-full h-full object-cover" alt="Preview frontal" />
                    ) : (
                      <>
                        <span className="material-symbols-outlined text-4xl text-outline group-hover:text-primary transition-all">add_a_photo</span>
                        <p className="font-anybody text-xs font-bold uppercase italic">Subir Frontal</p>
                      </>
                    )}
                  </label>
                </div>

                <div className="space-y-4">
                  <label className="font-mono text-[10px] tracking-widest uppercase text-on-surface-variant">Foto Posterior</label>
                  <label className="relative border-2 border-dashed border-outline-variant hover:border-primary transition-all rounded-lg h-40 flex flex-col items-center justify-center text-center gap-2 group cursor-pointer bg-surface-container-high/20 overflow-hidden">
                    <input type="file" className="hidden" accept="image/*" onChange={(e) => handleFileChange(e, 'rear')} required />
                    {previews.rear ? (
                      <img src={previews.rear} className="absolute inset-0 w-full h-full object-cover" alt="Preview trasera" />
                    ) : (
                      <>
                        <span className="material-symbols-outlined text-4xl text-outline group-hover:text-primary transition-all">add_a_photo</span>
                        <p className="font-anybody text-xs font-bold uppercase italic">Subir Posterior</p>
                      </>
                    )}
                  </label>
                </div>
              </div>
            </div>
          </div>

          <div className="flex flex-col md:flex-row items-center justify-end gap-8 pt-8">
            <div className="flex gap-4 w-full md:w-auto">
              <button
                type="button"
                onClick={() => navigate('/dashboard-user')}
                className="px-12 py-5 border-2 border-outline-variant font-mono text-xs font-black uppercase italic hover:bg-white hover:text-black hover:border-white transition-all duration-300 clip-corner"
              >
                Cancelar
              </button>
              <button
                type="submit"
                disabled={loading}
                className="px-12 py-5 bg-primary text-background font-anybody font-black italic uppercase text-sm shadow-glow-blue hover:shadow-glow-blue-lg hover:scale-[1.05] active:scale-95 transition-all duration-300 clip-corner disabled:opacity-50"
              >
                {loading ? 'OPTIMIZANDO...' : 'Finalizar Registro'}
              </button>
            </div>
          </div>
        </form>
      </main>
      <Footer />
    </div>
  )
}
