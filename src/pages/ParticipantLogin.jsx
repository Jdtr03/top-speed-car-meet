import { useState, useEffect } from 'react'
import { useNavigate, Link } from 'react-router-dom'
import Navbar from '../components/Navbar'
import { supabase } from '../lib/supabase'

export default function ParticipantLogin() {
  const navigate = useNavigate()
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState(null)

  // Al cargar el login, nos aseguramos de que no haya sesiones viejas estorbando
  useEffect(() => {
    const clearSession = async () => {
      await supabase.auth.signOut()
    }
    clearSession()
  }, [])

  const handleLogin = async (e) => {
    e.preventDefault()
    setLoading(true)
    setError(null)

    const formData = new FormData(e.target)
    const cedulaInput = formData.get('cedula').trim().toUpperCase().replace(/[^A-Z0-9]/g, '')
    const telefonoInput = formData.get('telefono').trim()

    try {
      // 1. VERIFICACIÓN: ¿Existe la cédula en nuestra base de datos?
      // Usamos un pequeño delay o nos aseguramos de que la consulta sea fresca
      const { data: userProfile, error: profileError } = await supabase
        .from('clientes')
        .select('cedula')
        .eq('cedula', cedulaInput)
        .maybeSingle()

      if (profileError) throw profileError

      if (!userProfile) {
        throw new Error('Usted no está registrado.')
      }

      // 2. Si existe, intentamos el login técnico
      const internalAuthEmail = `c${cedulaInput.toLowerCase()}@test.com`

      const { data, error: authError } = await supabase.auth.signInWithPassword({
        email: internalAuthEmail,
        password: telefonoInput,
      })

      if (authError) {
        if (authError.message.includes('Invalid login credentials')) {
          throw new Error('Teléfono incorrecto, intente de nuevo.')
        }
        throw authError
      }

      if (data.user) {
        navigate('/dashboard-user')
      }
    } catch (err) {
      setError(err.message)
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="min-h-screen bg-background text-on-surface font-grotesk flex flex-col relative overflow-hidden">
      <Navbar />

      <div className="fixed inset-0 z-0 bg-carbon opacity-10"></div>
      <div className="absolute inset-0 bg-gradient-to-tr from-black via-transparent to-primary/5 pointer-events-none"></div>

      <main className="relative z-10 flex-grow flex items-center justify-center p-4">
        <div className="w-full max-w-md">
          <header className="text-center mb-12">
            <div className="inline-flex items-center justify-center p-2 mb-6 border-b-2 border-primary shadow-glow-blue">
              <span className="material-symbols-outlined text-primary text-4xl">stadium</span>
            </div>
            <h1 className="font-anybody text-3xl md:text-4xl font-black italic uppercase tracking-tight text-on-background leading-none">
              Portal de <span className="text-primary text-neon">Participante</span>
            </h1>
            <p className="font-mono text-[10px] text-outline mt-4 uppercase tracking-[0.3em] opacity-60">Ingresa con tus datos de registro</p>
          </header>

          <section className="bg-surface-container-lowest p-8 md:p-12 border border-white/5 shadow-2xl relative group overflow-hidden">
            <form onSubmit={handleLogin} className="space-y-8">
              <div className="space-y-2 group/input">
                <label className="font-mono text-[10px] text-primary uppercase tracking-widest block" htmlFor="cedula">Cédula de Identidad</label>
                <div className="relative border-b border-outline-variant group-focus-within/input:border-primary transition-all">
                  <input
                    className="w-full bg-transparent border-0 py-4 px-0 font-anybody italic text-lg text-on-surface focus:ring-0 placeholder:text-surface-variant/40 outline-none uppercase"
                    id="cedula"
                    name="cedula"
                    placeholder="V12345678"
                    type="text"
                    required
                  />
                  <span className="absolute right-0 top-1/2 -translate-y-1/2 material-symbols-outlined text-outline-variant text-sm group-focus-within/input:text-primary transition-colors">badge</span>
                </div>
              </div>

              <div className="space-y-2 group/input">
                <label className="font-mono text-[10px] text-primary uppercase tracking-widest block" htmlFor="telefono">Número de Teléfono</label>
                <div className="relative border-b border-outline-variant group-focus-within/input:border-primary transition-all">
                  <input
                    className="w-full bg-transparent border-0 py-4 px-0 font-anybody italic text-lg text-on-surface focus:ring-0 placeholder:text-surface-variant/40 outline-none"
                    id="telefono"
                    name="telefono"
                    placeholder="04121234567"
                    type="tel"
                    required
                  />
                  <span className="absolute right-0 top-1/2 -translate-y-1/2 material-symbols-outlined text-outline-variant text-sm group-focus-within/input:text-primary transition-colors">call</span>
                </div>
              </div>

              {error && (
                <div className="bg-error/10 border border-error/20 p-4 text-error font-mono text-[10px] uppercase tracking-widest text-center">
                  {error}
                </div>
              )}

              <div className="pt-6">
                <button
                  className="w-full bg-primary text-background font-anybody font-black italic text-lg py-4 flex items-center justify-center gap-3 shadow-glow-blue hover:shadow-glow-blue-lg active:scale-95 transition-all clip-corner disabled:opacity-50"
                  type="submit"
                  disabled={loading}
                >
                  {loading ? 'ACCEDIENDO...' : 'ENTRAR AL DASHBOARD'}
                  <span className="material-symbols-outlined">{loading ? 'sync' : 'login'}</span>
                </button>
              </div>

              <div className="flex items-center justify-between font-mono text-[12px] pt-4 uppercase tracking-widest text-neutral-400">
                <span>¿No tienes cuenta?</span>
                <Link className="text-primary font-bold hover:underline transition-all ml-1" to="/register">
                  Regístrate
                </Link>
              </div>
            </form>
          </section>
        </div>
      </main>
    </div>
  )
}
