import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import Navbar from '../components/Navbar'

export default function PaymentPage() {
  const navigate = useNavigate()
  const [submitted, setSubmitted] = useState(false)

  const handleSubmit = (e) => {
    e.preventDefault()
    setSubmitted(true)
  }

  return (
    <div className="min-h-screen bg-background text-on-surface font-grotesk flex flex-col">
      <Navbar />
      
      <main className="flex-grow pt-32 pb-32 px-6 md:px-16 max-w-7xl mx-auto w-full relative">
        <div className="absolute inset-0 opacity-[0.02] pointer-events-none bg-carbon z-0" />
        
        {/* Page Title */}
        <div className="mb-16 relative z-10">
          <span className="font-mono text-[10px] tracking-[0.3em] uppercase text-primary mb-2 block">Checkout Process</span>
          <h2 className="font-anybody text-4xl md:text-5xl font-black uppercase italic tracking-tight leading-none">
            Finalizar <span className="text-primary text-neon">Inscripción</span>
          </h2>
          <div className="h-1 w-24 bg-primary mt-4 shadow-glow-blue"></div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 relative z-10">
          {/* Left Column: Summary & Payment Info */}
          <div className="lg:col-span-5 space-y-12">
            {/* Vehicle Summary Card */}
            <section className="border border-white/5 bg-surface-container-low p-6 relative overflow-hidden group">
              <div className="absolute top-0 right-0 bg-primary text-background font-mono text-[9px] font-black italic px-3 py-1 uppercase tracking-widest">APPROVED</div>
              <div className="flex flex-col md:flex-row gap-6">
                <div className="w-full md:w-32 h-24 bg-surface-container-high border border-white/10 overflow-hidden">
                  <img 
                    alt="Vehicle" 
                    className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-500" 
                    src="https://lh3.googleusercontent.com/aida-public/AB6AXuCUcuikBUWIux8orDvngovhvoB3U-TYFdWF8wsUyTBoMQ7tphrc66RbZW0SndDkyQs9TsdmjAZYRjjYhVG8-htBVLDebO0znXthfmqj57QtK2vNWPDXehO-oINqs7bRWoShz2E4rqRAnjQ0yUtSh_3HMQYO-NJvaWTJNePPNKDAS4HPPMTNgywv9CCSzz3_Jv9DEDob0Nfbg4OmWyoXYqLEr3baP9155RdyhCHCCSbOOVL8aegBa2RPHp07LJYs3SaJne9WEGdp2Ss"
                  />
                </div>
                <div className="flex-1">
                  <h3 className="font-anybody text-lg font-bold italic uppercase mb-1">Nissan Skyline R34 GT-R</h3>
                  <p className="font-mono text-[10px] text-outline uppercase tracking-widest">ID: #TS-9921</p>
                  <div className="flex justify-between items-end border-t border-outline-variant/20 mt-4 pt-4">
                    <span className="font-mono text-[10px] text-outline uppercase">Monto a pagar</span>
                    <span className="font-anybody text-2xl font-black text-primary text-neon-sm">$50.00</span>
                  </div>
                </div>
              </div>
            </section>

            {/* Payment Instructions */}
            <section className="space-y-6">
              <h2 className="font-anybody text-xl font-bold uppercase italic border-l-4 border-primary pl-4">Métodos de Pago</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="border border-white/5 p-5 bg-surface-container-lowest hover:border-primary/50 transition-all group">
                  <div className="flex items-center justify-between mb-3">
                    <span className="font-mono text-[9px] text-primary uppercase tracking-widest font-bold">Pago Móvil</span>
                    <span className="material-symbols-outlined text-outline group-hover:text-primary transition-colors">account_balance</span>
                  </div>
                  <div className="font-grotesk text-xs space-y-1 text-on-surface-variant">
                    <p className="text-on-surface font-bold">Banesco (0134)</p>
                    <p>RIF: J-12345678-9</p>
                    <p>Telf: 0412-555-0199</p>
                  </div>
                </div>
                <div className="border border-white/5 p-5 bg-surface-container-lowest hover:border-primary/50 transition-all group">
                  <div className="flex items-center justify-between mb-3">
                    <span className="font-mono text-[9px] text-primary uppercase tracking-widest font-bold">Zelle</span>
                    <span className="material-symbols-outlined text-outline group-hover:text-primary transition-colors">payments</span>
                  </div>
                  <div className="font-grotesk text-xs space-y-1 text-on-surface-variant">
                    <p className="text-on-surface font-bold">payments@topspeed.com</p>
                    <p>Owner: Top Speed Events</p>
                  </div>
                </div>
              </div>
            </section>
          </div>

          {/* Right Column: Form or Status */}
          <div className="lg:col-span-7">
            {!submitted ? (
              <div className="bg-surface-container-lowest border border-white/5 p-8 md:p-12 relative overflow-hidden shadow-2xl">
                <div className="absolute -top-10 -right-10 opacity-[0.03]">
                  <span className="material-symbols-outlined text-[200px]">speed</span>
                </div>
                
                <h2 className="font-anybody text-2xl font-black uppercase italic mb-8 relative z-10">Registrar Pago</h2>
                
                <form onSubmit={handleSubmit} className="space-y-8 relative z-10">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                    <div className="space-y-2 group">
                      <label className="font-mono text-[10px] text-outline group-focus-within:text-primary uppercase tracking-widest">Fecha</label>
                      <input 
                        className="w-full bg-transparent border-b border-outline-variant focus:border-primary outline-none py-3 text-on-surface transition-all font-anybody" 
                        type="date" 
                        required
                      />
                    </div>
                    <div className="space-y-2 group">
                      <label className="font-mono text-[10px] text-outline group-focus-within:text-primary uppercase tracking-widest">Método</label>
                      <select className="w-full bg-transparent border-b border-outline-variant focus:border-primary outline-none py-3 text-on-surface transition-all font-anybody appearance-none cursor-pointer">
                        <option className="bg-background" value="pago-movil">Pago Móvil</option>
                        <option className="bg-background" value="zelle">Zelle</option>
                        <option className="bg-background" value="binance">Binance</option>
                        <option className="bg-background" value="cash">Efectivo</option>
                      </select>
                    </div>
                    <div className="space-y-2 group">
                      <label className="font-mono text-[10px] text-outline group-focus-within:text-primary uppercase tracking-widest">Referencia</label>
                      <input 
                        className="w-full bg-transparent border-b border-outline-variant focus:border-primary outline-none py-3 text-on-surface transition-all font-anybody" 
                        placeholder="TXN-000000" 
                        type="text" 
                        required
                      />
                    </div>
                    <div className="space-y-2 group">
                      <label className="font-mono text-[10px] text-outline group-focus-within:text-primary uppercase tracking-widest">Monto ($)</label>
                      <input 
                        className="w-full bg-transparent border-b border-outline-variant focus:border-primary outline-none py-3 text-on-surface transition-all font-anybody" 
                        placeholder="50.00" 
                        type="number" 
                        step="0.01" 
                        required
                      />
                    </div>
                  </div>

                  <div className="space-y-4">
                    <label className="font-mono text-[10px] text-outline uppercase tracking-widest">Comprobante</label>
                    <div className="border-2 border-dashed border-outline-variant hover:border-primary transition-all rounded-lg p-12 flex flex-col items-center justify-center text-center gap-4 group/upload cursor-pointer bg-surface-container-high/20">
                      <span className="material-symbols-outlined text-4xl text-outline group-hover/upload:text-primary group-hover/upload:scale-110 transition-all">add_a_photo</span>
                      <div className="space-y-1">
                        <p className="font-anybody text-sm font-bold uppercase italic">Sube tu comprobante</p>
                        <p className="font-mono text-[9px] text-outline uppercase">JPG, PNG o PDF (Max 5MB)</p>
                      </div>
                    </div>
                  </div>

                  <button 
                    className="w-full bg-primary text-background font-anybody font-black italic uppercase py-6 shadow-glow-blue hover:shadow-glow-blue-lg active:scale-95 transition-all clip-corner mt-4" 
                    type="submit"
                  >
                    Confirmar Pago
                  </button>
                </form>
              </div>
            ) : (
              <div className="bg-surface-container-lowest border border-primary/20 p-8 md:p-12 relative overflow-hidden shadow-2xl text-center">
                <div className="h-20 w-20 bg-primary/20 rounded-full flex items-center justify-center mx-auto mb-8 shadow-glow-blue">
                  <span className="material-symbols-outlined text-primary text-4xl animate-bounce">verified</span>
                </div>
                <h2 className="font-anybody text-3xl font-black uppercase italic mb-4">¡Pago Recibido!</h2>
                <p className="text-on-surface-variant font-grotesk mb-8 max-w-sm mx-auto">Tu comprobante ha sido enviado a revisión. Te notificaremos una vez sea aprobado.</p>
                
                <div className="bg-surface-container-high/30 border border-white/5 p-6 mb-8 text-left space-y-4 font-mono text-[11px] uppercase tracking-widest">
                  <div className="flex justify-between">
                    <span className="text-outline">Status</span>
                    <span className="text-primary font-black italic">EN REVISIÓN</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-outline">Referencia</span>
                    <span className="text-on-surface">TXN-488291</span>
                  </div>
                </div>

                <button 
                  onClick={() => navigate('/dashboard-user')}
                  className="font-anybody font-bold italic uppercase text-primary hover:underline transition-all flex items-center justify-center gap-2 mx-auto"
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
