import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import Navbar from '../components/Navbar'
import { supabase } from '../lib/supabase'

export default function AdminLogin() {
  const navigate = useNavigate()
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState(null)

  // Limpieza de sesiones al cargar para evitar conflictos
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
    const usuario = formData.get('usuario').trim().toLowerCase()
    const password = formData.get('password')

    try {
      // 1. Verificar si el usuario existe y es admin en la tabla de clientes
      const { data: profile, error: profileError } = await supabase
        .from('clientes')
        .select('correo, is_admin')
        .eq('usuario', usuario)
        .maybeSingle()

      if (profileError) throw profileError
      
      if (!profile || !profile.is_admin) {
        throw new Error('ACCESO DENEGADO: Usuario no encontrado o sin permisos.')
      }

      // 2. Intentar el login técnico con el correo asociado y la contraseña
      const { data, error: authError } = await supabase.auth.signInWithPassword({
        email: profile.correo,
        password: password,
      })

      if (authError) {
        if (authError.message.includes('Invalid login credentials')) {
          throw new Error('Contraseña incorrecta.')
        }
        throw authError
      }

      // Si todo está bien, va al dashboard
      navigate('/dashboard-admin')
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
              <span className="material-symbols-outlined text-primary text-4xl">terminal</span>
            </div>
            <h1 className="font-anybody text-3xl md:text-4xl font-black italic uppercase tracking-tight text-on-background leading-none">
              Panel de Control <span className="text-primary text-neon">TOP SPEED</span>
            </h1>
            <p className="font-mono text-[10px] text-outline mt-4 uppercase tracking-[0.3em] opacity-60">ADMINISTRATIVE ACCESS ONLY</p>
          </header>

          <section className="bg-surface-container-lowest p-8 md:p-12 border border-white/5 shadow-2xl relative group overflow-hidden">
            <form onSubmit={handleLogin} className="space-y-8">
              <div className="space-y-2 group/input">
                <label className="font-mono text-[10px] text-primary uppercase tracking-widest block" htmlFor="usuario">Usuario Administrador</label>
                <div className="relative border-b border-outline-variant group-focus-within/input:border-primary transition-all">
                   <input 
                     className="w-full bg-transparent border-0 py-4 px-0 font-anybody italic text-lg text-on-surface focus:ring-0 placeholder:text-surface-variant/40 outline-none" 
                     id="usuario" 
                     name="usuario" 
                     placeholder="Ej: admin_master" 
                     type="text"
                     required
                   />
                   <span className="absolute right-0 top-1/2 -translate-y-1/2 material-symbols-outlined text-outline-variant text-sm group-focus-within/input:text-primary transition-colors">admin_panel_settings</span>
                 </div>
              </div>

              <div className="space-y-2 group/input">
                <label className="font-mono text-[10px] text-primary uppercase tracking-widest block" htmlFor="password">Contraseña</label>
                <div className="relative border-b border-outline-variant group-focus-within/input:border-primary transition-all">
                  <input 
                    className="w-full bg-transparent border-0 py-4 px-0 font-anybody italic text-lg text-on-surface focus:ring-0 placeholder:text-surface-variant/40 outline-none" 
                    id="password" 
                    name="password" 
                    placeholder="••••••••" 
                    type="password"
                    required
                  />
                  <span className="absolute right-0 top-1/2 -translate-y-1/2 material-symbols-outlined text-outline-variant text-sm group-focus-within/input:text-primary transition-colors">lock</span>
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
                  {loading ? 'AUTENTICANDO...' : 'ENTRAR AL SISTEMA'}
                  <span className="material-symbols-outlined">{loading ? 'sync' : 'key'}</span>
                </button>
              </div>
            </form>
          </section>
        </div>
      </main>
    </div>
  )
}

