import { Link } from 'react-router-dom'

export default function Footer() {
  return (
    <footer className="bg-surface-container-low border-t-2 border-primary/20 text-center
      flex flex-col items-center gap-4 py-12 px-4 mb-16 md:mb-0">
      <span className="font-anybody text-headline-md font-bold italic text-primary text-neon">
        TOP SPEED VENEZUELA
      </span>

      <div className="flex flex-wrap justify-center gap-8 mt-4">
        {[
          { label: 'Políticas de Comportamiento', href: '/politicas', isRoute: true },
          { label: 'Privacy Policy',    href: '#' },
          { label: 'Terms of Service',  href: '#' },
          { label: 'Contact',           href: '#' },
        ].map(l => l.isRoute ? (
          <Link
            key={l.label}
            to={l.href}
            className="font-grotesk text-body-md text-on-surface-variant
              hover:text-white transition-colors opacity-80 hover:opacity-100"
          >
            {l.label}
          </Link>
        ) : (
          <a
            key={l.label}
            href={l.href}
            className="font-grotesk text-body-md text-on-surface-variant
              hover:text-white transition-colors opacity-80 hover:opacity-100"
          >
            {l.label}
          </a>
        ))}
        <Link 
          to="/login-admin"
          className="font-grotesk text-body-md text-primary/60
            hover:text-primary transition-colors hover:opacity-100"
        >
          Admin Access
        </Link>
      </div>

      <p className="font-mono text-label-sm text-on-surface-variant mt-8 opacity-60">
        © 2024 TOP SPEED VENEZUELA. ALL RIGHTS RESERVED.
      </p>
    </footer>
  )
}
