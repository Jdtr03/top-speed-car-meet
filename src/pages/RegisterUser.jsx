import { useState } from 'react'
import { useNavigate, Link } from 'react-router-dom'
import Navbar from '../components/Navbar'
import Footer from '../components/Footer'
import { supabase } from '../lib/supabase'

export default function RegisterUser() {
  const navigate = useNavigate()
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState(null)

  const handleRegister = async (e) => {
    e.preventDefault()
    setLoading(true)
    setError(null)

    const formData = new FormData(e.target)
    const nombre = formData.get('nombre').trim().toUpperCase()
    const apellido = formData.get('apellido').trim().toUpperCase()
    const cedula = formData.get('cedula').trim().toUpperCase().replace(/[^A-Z0-9]/g, '')
    const telefono = formData.get('telefono').trim()
    const emailReal = formData.get('email').trim().toLowerCase()

    try {
      // 1. VERIFICACIÓN PREVIA DE DUPLICADOS
      // Buscamos si alguno de los 3 datos críticos ya existe en la tabla clientes
      const { data: existingUser, error: checkError } = await supabase
        .from('clientes')
        .select('cedula, correo, telefono')
        .or(`cedula.eq.${cedula},correo.eq.${emailReal},telefono.eq.${telefono}`)
        .maybeSingle()

      if (existingUser) {
        if (existingUser.cedula === cedula) {
          throw new Error('Est@ Cédula ya está registrado, por favor use otro o inicie sesión.')
        }
        if (existingUser.correo === emailReal) {
          throw new Error('Est@ Correo ya está registrado, por favor use otro o inicie sesión.')
        }
        if (existingUser.telefono === telefono) {
          throw new Error('Est@ Teléfono ya está registrado, por favor use otro o inicie sesión.')
        }
      }

      // 2. Si no hay duplicados, procedemos con el registro técnico
      const internalAuthEmail = `c${cedula.toLowerCase()}@test.com`
      const internalPassword = telefono

      const { data: authData, error: authError } = await supabase.auth.signUp({
        email: internalAuthEmail,
        password: internalPassword,
        options: {
          data: {
            display_name: `${nombre} ${apellido}`,
            cedula,
            telefono,
            email_real: emailReal
          }
        }
      })

      if (authError) throw authError

      if (authData.user) {
        const { error: profileError } = await supabase
          .from('clientes')
          .insert([
            {
              id: authData.user.id,
              nombre,
              apellido,
              cedula,
              correo: emailReal,
              telefono,
              is_admin: false
            }
          ])

        if (profileError) throw profileError

        alert('¡Registro exitoso! Ya puedes iniciar sesión con tus datos.')
        navigate('/login-participant')
      }
    } catch (err) {
      setError(err.message)
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="min-h-screen flex flex-col bg-background">
      <Navbar />
      <main className="flex-grow flex items-center justify-center py-24 px-4 relative overflow-hidden">
        <div className="absolute inset-0 opacity-[0.03] pointer-events-none bg-carbon z-0" />

        <div className="w-full max-w-xl relative z-10 mt-12">
          <div className="mb-10 flex flex-col items-center">
            <h1 className="font-anybody font-black italic text-4xl md:text-5xl text-center uppercase tracking-tighter leading-none mb-4">
              Registro de <span className="text-primary text-neon">Participante</span>
            </h1>
            <p className="font-grotesk text-on-surface-variant text-center max-w-sm">
              Completa tus datos para el evento.
            </p>
          </div>

          <div className="bg-surface-container-lowest border border-white/5 p-8 md:p-12 relative overflow-hidden shadow-2xl">
            <form onSubmit={handleRegister} className="space-y-6 relative z-10">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2 group">
                  <label className="font-mono text-[10px] tracking-widest uppercase text-primary" htmlFor="nombre">Nombres</label>
                  <input
                    className="w-full bg-transparent border-b border-outline-variant focus:border-primary focus:ring-0 text-on-surface font-grotesk py-3 outline-none uppercase"
                    id="nombre" name="nombre" placeholder="JUAN JOSE" type="text" required
                  />
                </div>
                <div className="space-y-2 group">
                  <label className="font-mono text-[10px] tracking-widest uppercase text-primary" htmlFor="apellido">Apellidos</label>
                  <input
                    className="w-full bg-transparent border-b border-outline-variant focus:border-primary focus:ring-0 text-on-surface font-grotesk py-3 outline-none uppercase"
                    id="apellido" name="apellido" placeholder="PÉREZ GUTIÉRREZ" type="text" required
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2 group">
                  <label className="font-mono text-[10px] tracking-widest uppercase text-primary" htmlFor="cedula">Cédula</label>
                  <input
                    className="w-full bg-transparent border-b border-outline-variant focus:border-primary focus:ring-0 text-on-surface font-grotesk py-3 outline-none uppercase"
                    id="cedula" name="cedula" placeholder="12345678" type="text" required
                  />
                </div>
                <div className="space-y-2 group">
                  <label className="font-mono text-[10px] tracking-widest uppercase text-primary" htmlFor="telefono">Teléfono</label>
                  <input
                    className="w-full bg-transparent border-b border-outline-variant focus:border-primary focus:ring-0 text-on-surface font-grotesk py-3 outline-none"
                    id="telefono" name="telefono" placeholder="04121234567" type="tel" required
                  />
                </div>
              </div>

              <div className="space-y-2 group">
                <label className="font-mono text-[10px] tracking-widest uppercase text-primary" htmlFor="email">Correo Electrónico</label>
                <input
                  className="w-full bg-transparent border-b border-outline-variant focus:border-primary focus:ring-0 text-on-surface font-grotesk py-3 outline-none"
                  id="email" name="email" placeholder="ejemplo@correo.com" type="email" required
                />
              </div>

              {error && (
                <div className="bg-error/10 border border-error/20 p-4 text-error font-mono text-[10px] uppercase tracking-widest text-center leading-relaxed">
                  {error}
                </div>
              )}

              <div className="pt-4">
                <button
                  type="submit"
                  disabled={loading}
                  className="w-full bg-primary text-background font-anybody font-black italic uppercase py-5 flex items-center justify-center gap-3 transition-all hover:scale-[1.02] active:scale-95 shadow-glow-blue hover:shadow-glow-blue-lg clip-corner disabled:opacity-50"
                >
                  {loading ? 'PROCESANDO...' : 'Finalizar Registro'}
                  <span className="material-symbols-outlined">{loading ? 'sync' : 'done_all'}</span>
                </button>
              </div>

              <p className="text-center font-mono text-[10px] uppercase tracking-widest text-outline">
                ¿Ya tienes cuenta? <Link to="/login-participant" className="text-primary hover:underline">Inicia sesión aquí</Link>
              </p>
            </form>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  )
}
