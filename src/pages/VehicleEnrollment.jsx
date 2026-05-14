import { useNavigate } from 'react-router-dom'
import Navbar from '../components/Navbar'
import Footer from '../components/Footer'

export default function VehicleEnrollment() {
  const navigate = useNavigate()

  const handleSubmit = (e) => {
    e.preventDefault()
    // Here we would normally handle form submission
    alert('¡Registro completado con éxito! Tu vehículo está en revisión.')
    navigate('/dashboard-user')
  }

  return (
    <div className="min-h-screen flex flex-col bg-background">
      <Navbar />
      <main className="flex-grow max-w-5xl mx-auto w-full px-4 pt-32 pb-24 relative">
        <div className="absolute inset-0 opacity-[0.02] pointer-events-none bg-carbon z-0" />
        
        {/* Progress Stepper */}
        <div className="flex items-center justify-center gap-4 mb-16 relative z-10">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full border border-primary/40 flex items-center justify-center bg-surface-container-high">
              <span className="material-symbols-outlined text-primary text-base">check</span>
            </div>
            <span className="font-mono text-[10px] tracking-widest text-on-surface-variant uppercase">Personal</span>
          </div>
          <div className="h-px w-12 bg-outline-variant/30" />
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-full border-2 border-primary flex items-center justify-center bg-primary/10 shadow-glow-blue animate-pulse">
              <span className="font-anybody italic font-black text-primary">02</span>
            </div>
            <span className="font-anybody italic font-bold text-primary text-sm uppercase">Vehicle</span>
          </div>
          <div className="h-px w-12 bg-outline-variant/30" />
          <div className="flex items-center gap-3 opacity-40">
            <div className="w-10 h-10 rounded-full border border-outline-variant flex items-center justify-center">
              <span className="font-mono text-[10px] tracking-widest">03</span>
            </div>
            <span className="font-mono text-[10px] tracking-widest uppercase">Review</span>
          </div>
        </div>

        {/* Section Heading */}
        <div className="mb-12 text-center md:text-left relative z-10">
          <h1 className="font-anybody font-black italic tracking-tighter uppercase text-4xl md:text-5xl leading-none mb-3">
            Inscripción de <span className="text-primary text-neon">Vehículo</span>
          </h1>
          <p className="text-on-surface-variant max-w-xl font-grotesk text-body-md opacity-80">
            Sube la adrenalina. Completa los detalles técnicos de tu máquina para participar en la EXPO SHOW 2024.
          </p>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="space-y-8 relative z-10">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            
            {/* Specs Card */}
            <div className="bg-surface-container-low border border-white/5 p-8 relative overflow-hidden group shadow-xl">
              <div className="absolute top-0 right-0 p-4 opacity-5 group-hover:opacity-10 transition-opacity">
                <span className="material-symbols-outlined text-8xl">settings_suggest</span>
              </div>
              <h3 className="font-mono text-[11px] text-primary mb-8 flex items-center gap-2 uppercase tracking-[0.2em] font-black">
                <span className="material-symbols-outlined text-base">minor_crash</span>
                Especificaciones Básicas
              </h3>
              
              <div className="space-y-8">
                <div className="group">
                  <label className="block font-mono text-[10px] text-on-surface-variant mb-1 uppercase tracking-widest group-focus-within:text-primary transition-colors">Marca</label>
                  <input className="w-full bg-transparent border-b-2 border-outline-variant focus:border-primary focus:ring-0 transition-all py-3 text-on-surface placeholder:text-outline/40 font-grotesk outline-none" placeholder="Ej. Nissan, Toyota, BMW" type="text" required />
                </div>
                <div className="group">
                  <label className="block font-mono text-[10px] text-on-surface-variant mb-1 uppercase tracking-widest group-focus-within:text-primary transition-colors">Modelo</label>
                  <input className="w-full bg-transparent border-b-2 border-outline-variant focus:border-primary focus:ring-0 transition-all py-3 text-on-surface placeholder:text-outline/40 font-grotesk outline-none" placeholder="Ej. Skyline GT-R R34" type="text" required />
                </div>
                <div className="grid grid-cols-2 gap-6">
                  <div className="group">
                    <label className="block font-mono text-[10px] text-on-surface-variant mb-1 uppercase tracking-widest group-focus-within:text-primary transition-colors">Año</label>
                    <input className="w-full bg-transparent border-b-2 border-outline-variant focus:border-primary focus:ring-0 transition-all py-3 text-on-surface placeholder:text-outline/40 font-grotesk outline-none" placeholder="1999" type="number" required />
                  </div>
                  <div className="group">
                    <label className="block font-mono text-[10px] text-on-surface-variant mb-1 uppercase tracking-widest group-focus-within:text-primary transition-colors">Categoría</label>
                    <select className="w-full bg-transparent border-b-2 border-outline-variant focus:border-primary focus:ring-0 transition-all py-3 text-on-surface appearance-none font-grotesk cursor-pointer outline-none">
                      <option className="bg-surface-container" value="tuning">Tuning</option>
                      <option className="bg-surface-container" value="classic">Classic</option>
                      <option className="bg-surface-container" value="exotic">Exotic</option>
                      <option className="bg-surface-container" value="muscle">Muscle</option>
                      <option className="bg-surface-container" value="jdm">JDM</option>
                    </select>
                  </div>
                </div>
              </div>
            </div>

            {/* Upload Card */}
            <div className="bg-surface-container-low border border-white/5 p-8 relative overflow-hidden group shadow-xl">
              <h3 className="font-mono text-[11px] text-primary mb-8 flex items-center gap-2 uppercase tracking-[0.2em] font-black">
                <span className="material-symbols-outlined text-base">photo_camera</span>
                Galería del Vehículo
              </h3>
              
              <div className="space-y-6">
                {/* Photo Upload: Frontal */}
                <div className="space-y-4">
                  <label className="font-mono text-[10px] tracking-widest uppercase text-on-surface-variant">Foto Frontal del Vehículo</label>
                  <div className="border-2 border-dashed border-outline-variant hover:border-primary transition-all rounded-lg p-12 flex flex-col items-center justify-center text-center gap-4 group cursor-pointer bg-surface-container-high/20">
                    <span className="material-symbols-outlined text-4xl text-outline group-hover:text-primary group-hover:scale-110 transition-all">add_a_photo</span>
                    <div className="space-y-1">
                      <p className="font-anybody text-sm font-bold uppercase italic">Subir Foto Frontal</p>
                      <p className="font-mono text-[9px] text-outline uppercase">JPG o PNG (Max 5MB)</p>
                    </div>
                  </div>
                </div>

                {/* Photo Upload: Trasera */}
                <div className="space-y-4">
                  <label className="font-mono text-[10px] tracking-widest uppercase text-on-surface-variant">Foto Posterior del Vehículo</label>
                  <div className="border-2 border-dashed border-outline-variant hover:border-primary transition-all rounded-lg p-12 flex flex-col items-center justify-center text-center gap-4 group cursor-pointer bg-surface-container-high/20">
                    <span className="material-symbols-outlined text-4xl text-outline group-hover:text-primary group-hover:scale-110 transition-all">add_a_photo</span>
                    <div className="space-y-1">
                      <p className="font-anybody text-sm font-bold uppercase italic">Subir Foto Posterior</p>
                      <p className="font-mono text-[9px] text-outline uppercase">JPG o PNG (Max 5MB)</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Mods Card */}
          <div className="bg-surface-container-low border border-white/5 p-8 relative overflow-hidden group shadow-xl">
            <div className="absolute top-0 right-0 p-6 opacity-5 group-hover:opacity-10 transition-opacity">
              <span className="material-symbols-outlined text-9xl">terminal</span>
            </div>
            <h3 className="font-mono text-[11px] text-primary mb-8 flex items-center gap-2 uppercase tracking-[0.2em] font-black">
              <span className="material-symbols-outlined text-base">edit_note</span>
              Mods & Descripción Técnica
            </h3>
            <textarea
              className="w-full bg-surface-container-high/40 border-2 border-outline-variant focus:border-primary focus:ring-0 transition-all rounded p-6 text-on-surface placeholder:text-outline/40 font-grotesk resize-none outline-none"
              placeholder="Listado de modificaciones (Motor, Suspensión, Interior, Bodykit...)"
              rows="5"
              required
            ></textarea>
          </div>

          {/* Actions */}
          <div className="flex flex-col md:flex-row items-center justify-between gap-8 pt-8">
            <div className="flex items-center gap-4 text-on-surface-variant/60 group">
              <span className="material-symbols-outlined text-2xl group-hover:text-primary transition-colors">info</span>
              <p className="font-mono text-[10px] uppercase tracking-tighter leading-tight">
                Tu vehículo pasará por una revisión técnica previa<br />por el equipo de Top Speed Venezuela.
              </p>
            </div>
            <div className="flex gap-4 w-full md:w-auto">
              <button
                type="button"
                onClick={() => navigate('/register')}
                className="flex-1 md:flex-none px-12 py-5 border-2 border-outline-variant font-mono text-xs font-black uppercase italic hover:bg-white hover:text-black hover:border-white transition-all duration-300 clip-corner"
              >
                Atrás
              </button>
              <button
                type="submit"
                className="flex-1 md:flex-none px-12 py-5 bg-primary text-background font-anybody font-black italic uppercase text-sm shadow-glow-blue hover:shadow-glow-blue-lg hover:scale-[1.05] active:scale-95 transition-all duration-300 clip-corner"
              >
                Finalizar Registro
              </button>
            </div>
          </div>
        </form>
      </main>
      <Footer />
    </div>
  )
}
