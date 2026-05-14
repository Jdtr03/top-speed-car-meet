import { useState, useEffect } from 'react'
import { Link, useLocation } from 'react-router-dom'

const links = [
  { label: 'Home', href: '/', active: true },
  { label: 'Inicio de Sesión', href: '/login-participant', active: false },
  { label: 'Cars', href: '/#events', active: false },
  { label: 'Info', href: '/#schedule', active: false },
]

const mobileLinks = [
  { label: 'Home', icon: 'home', href: '/' },
  { label: 'Login', icon: 'login', href: '/login-participant' },
  { label: 'Cars', icon: 'directions_car', href: '/#events' },
  { label: 'Info', icon: 'info', href: '/#schedule' },
]

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)
  const location = useLocation()
  const activeLink = location.pathname + location.hash

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20)
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <>
      {/* ─── Top App Bar ─── */}
      <header
        className={`fixed top-0 left-0 right-0 z-50 flex items-center justify-between
          px-4 md:px-16 py-4 transition-all duration-300
          border-b border-outline-variant/30
          ${scrolled ? 'bg-background/95 backdrop-blur-md shadow-[0_4px_30px_rgba(0,0,0,0.6)]' : 'bg-background/80 backdrop-blur-sm'}`}
      >
        {/* Left: hamburger + brand */}
        <div className="flex items-center gap-4">
          <button
            onClick={() => setMenuOpen(!menuOpen)}
            className="md:hidden text-on-surface-variant hover:text-primary transition-colors"
            aria-label="Toggle menu"
          >
            <span className="material-symbols-outlined">{menuOpen ? 'close' : 'menu'}</span>
          </button>
          <Link to="/" className="font-anybody text-headline-md italic tracking-tighter text-on-background hover:text-primary transition-colors">
            TOP SPEED
          </Link>
        </div>

        {/* Centre: desktop nav */}
        <nav className="hidden md:flex gap-8">
          {links.map(l => {
            const isActive = activeLink === l.href || (l.href === '/' && activeLink === '')
            return (
              <Link
                key={l.label}
                to={l.href}
                onClick={() => setMenuOpen(false)}
                className={`font-mono text-base tracking-widest transition-all duration-200 hover:scale-105
                  ${isActive ? 'text-primary scale-110 font-bold' : 'text-on-surface-variant hover:text-primary'}`}
              >
                {l.label}
              </Link>
            )
          })}
        </nav>

        {/* Right: account icon */}
        <Link to="/login-participant" className="text-primary hover:text-primary/80 transition-colors">
          <span className="material-symbols-outlined">account_circle</span>
        </Link>
      </header>

      {/* ─── Mobile Slide-down Menu ─── */}
      <div
        className={`fixed top-[57px] left-0 right-0 z-40 bg-surface-container-low border-b border-outline-variant/20
          md:hidden transition-all duration-300 overflow-hidden
          ${menuOpen ? 'max-h-64 opacity-100' : 'max-h-0 opacity-0'}`}
      >
        <nav className="flex flex-col px-6 py-4 gap-4">
          {links.map(l => (
            <Link
              key={l.label}
              to={l.href}
              onClick={() => setMenuOpen(false)}
              className="font-mono text-label-sm tracking-widest text-on-surface-variant hover:text-primary transition-colors py-2 border-b border-outline-variant/10"
            >
              {l.label}
            </Link>
          ))}
        </nav>
      </div>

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
      </nav>
    </>
  )
}

