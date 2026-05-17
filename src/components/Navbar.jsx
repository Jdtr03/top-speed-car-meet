import { useState, useEffect } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { supabase } from '../lib/supabase'

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [isLoggedIn, setIsLoggedIn] = useState(false)
  const location = useLocation()
  const activeLink = location.pathname + location.hash

  // Páginas que pertenecen a la sección de usuario autenticado
  const isAuthSection = ['/dashboard-user', '/enroll-vehicle', '/payment'].includes(location.pathname)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20)
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    const checkAuth = async () => {
      const { data: { user } } = await supabase.auth.getUser()
      setIsLoggedIn(!!user)
    }
    checkAuth()

    const { data: { subscription } } = supabase.auth.onAuthStateChange((_event, session) => {
      setIsLoggedIn(!!session?.user)
    })

    return () => subscription.unsubscribe()
  }, [])

  // Links dinámicos: si está logueado en sección de usuario, cambia Login → Vehículos
  const desktopLinks = isLoggedIn && isAuthSection
    ? [
        { label: 'Home', href: '/' },
        { label: 'Vehículos', href: '/dashboard-user' },
        { label: 'Pagos', href: '/payment' },
      ]
    : [
        { label: 'Home', href: '/' },
        { label: 'Login', href: '/login-participant' },
        { label: 'Experiencia', href: '/#events' },
        { label: 'Info', href: '/#schedule' },
      ]

  const mobileLinks = isLoggedIn && isAuthSection
    ? [
        { label: 'Home', icon: 'home', href: '/' },
        { label: 'Vehículos', icon: 'directions_car', href: '/dashboard-user' },
        { label: 'Pagos', icon: 'payments', href: '/payment' },
      ]
    : [
        { label: 'Home', icon: 'home', href: '/' },
        { label: 'Login', icon: 'login', href: '/login-participant' },
        { label: 'Cars', icon: 'directions_car', href: '/#events' },
        { label: 'Info', icon: 'info', href: '/#schedule' },
      ]

  return (
    <>
      {/* ─── Top App Bar ─── */}
      <header
        className={`fixed top-0 left-0 right-0 z-50 flex items-center justify-between
          px-4 md:px-16 py-4 transition-all duration-300
          border-b border-outline-variant/30
          ${scrolled ? 'bg-background/95 backdrop-blur-md shadow-[0_4px_30px_rgba(0,0,0,0.6)]' : 'bg-background/80 backdrop-blur-sm'}`}
      >
        {/* Left: brand */}
        <div className="flex items-center gap-4">
          <Link to="/" className="font-anybody text-headline-md italic tracking-tighter text-on-background hover:text-primary transition-colors">
            TOP SPEED
          </Link>
        </div>

        {/* Centre: desktop nav */}
        <nav className="hidden md:flex gap-8">
          {desktopLinks.map(l => {
            const isActive = activeLink === l.href || (l.href === '/' && activeLink === '')
            return (
              <Link
                key={l.label}
                to={l.href}
                className={`font-mono text-base tracking-widest transition-all duration-200 hover:scale-105
                  ${isActive ? 'text-primary scale-110 font-bold' : 'text-on-surface-variant hover:text-primary'}`}
              >
                {l.label}
              </Link>
            )
          })}
        </nav>

        {/* Right: Logout (solo en sección auth) o vacío */}
        <div className="flex items-center gap-3">
          {isLoggedIn && isAuthSection && (
            <button
              onClick={async () => {
                await supabase.auth.signOut()
                window.location.href = '/login-participant'
              }}
              className="hidden sm:flex items-center gap-2 font-mono text-[10px] tracking-widest uppercase text-error hover:bg-error/10 px-4 py-2 border border-error/20 transition-all"
            >
              <span className="material-symbols-outlined text-sm">logout</span>
              Salir
            </button>
          )}
        </div>
      </header>

      {/* ─── Bottom Nav (Mobile) ─── */}
      <nav className="md:hidden fixed bottom-0 w-full z-50 rounded-t-2xl
        bg-surface-container-lowest/95 backdrop-blur-lg
        border-t border-outline-variant/20 shadow-[0_-4px_20px_rgba(0,0,0,0.5)]
        flex justify-around items-center px-4 pb-2 pt-2">
        {mobileLinks.map(l => {
          const isActive = activeLink === l.href || (l.href === '/' && activeLink === '')
          return (
            <Link
              key={l.label}
              to={l.href}
              className={`flex flex-col items-center justify-center gap-0.5 px-3 py-1 rounded-xl
                transition-all duration-150 scale-90
                ${isActive
                  ? 'text-primary bg-primary/10'
                  : 'text-on-surface-variant hover:text-primary hover:bg-surface-variant/40'}`}
            >
              <span className="material-symbols-outlined text-[22px]">{l.icon}</span>
              <span className="font-mono text-[10px] tracking-wider">{l.label}</span>
            </Link>
          )
        })}
        {/* Botón de salir en móvil (solo en sección auth) */}
        {isLoggedIn && isAuthSection && (
          <button
            onClick={async () => {
              await supabase.auth.signOut()
              window.location.href = '/login-participant'
            }}
            className="flex flex-col items-center justify-center gap-0.5 px-3 py-1 rounded-xl
              transition-all duration-150 scale-90 text-error hover:bg-error/10"
          >
            <span className="material-symbols-outlined text-[22px]">logout</span>
            <span className="font-mono text-[10px] tracking-wider">Salir</span>
          </button>
        )}
      </nav>
    </>
  )
}
