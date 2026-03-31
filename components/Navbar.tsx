'use client'

import { useState, useEffect, useRef } from 'react'
import { Menu, X } from 'lucide-react'

const links = [
  { label: 'Inicio',        href: '#inicio' },
  { label: 'Nosotros',     href: '#nosotros' },
  { label: 'Servicios',    href: '#servicios' },
  { label: 'Publicaciones',href: '#publicaciones' },
  { label: 'Testimonios',  href: '#testimonios' },
  { label: 'Contacto',     href: '#contacto' },
]

export default function Navbar() {
  const [scrolled, setScrolled]       = useState(false)
  const [menuOpen, setMenuOpen]       = useState(false)
  const [activeSection, setActive]    = useState('inicio')
  const observerRef = useRef<IntersectionObserver | null>(null)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    const ids = links.map((l) => l.href.replace('#', ''))
    const els = ids.map((id) => document.getElementById(id)).filter(Boolean) as HTMLElement[]

    observerRef.current = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => { if (e.isIntersecting) setActive(e.target.id) })
      },
      { rootMargin: '-30% 0px -60% 0px', threshold: 0 }
    )
    els.forEach((el) => observerRef.current!.observe(el))
    return () => observerRef.current?.disconnect()
  }, [])

  const handleLink = (href: string) => {
    setMenuOpen(false)
    const id = href.replace('#', '')
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <>
      <header
        style={{
          position: 'fixed',
          top: 0,
          left: 0,
          right: 0,
          zIndex: 50,
          height: 'var(--navbar-h)',
          transition: 'background-color 0.3s, border-color 0.3s, backdrop-filter 0.3s',
          backgroundColor: scrolled ? 'rgba(13,15,14,0.94)' : 'transparent',
          borderBottom: scrolled ? '1px solid var(--color-border)' : '1px solid transparent',
          backdropFilter: scrolled ? 'blur(12px)' : 'none',
          WebkitBackdropFilter: scrolled ? 'blur(12px)' : 'none',
        }}
      >
        <nav
          className="site-container"
          style={{
            height: '100%',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
          }}
          aria-label="Navegación principal"
        >
          {/* Logo */}
          <button
            onClick={() => handleLink('#inicio')}
            style={{
              background: 'none',
              border: 'none',
              cursor: 'pointer',
              padding: 0,
              display: 'flex',
              flexDirection: 'column',
              lineHeight: 1,
            }}
            aria-label="Ir al inicio"
          >
            <span
              style={{
                fontFamily: "'Playfair Display', serif",
                fontWeight: 700,
                fontSize: '1.2rem',
                color: 'var(--color-white)',
                letterSpacing: '0.1em',
              }}
            >
              ANTORCHA
            </span>
            <span
              style={{
                fontFamily: "'Figtree', sans-serif",
                fontWeight: 500,
                fontSize: '0.58rem',
                color: 'var(--color-accent)',
                letterSpacing: '0.38em',
                textTransform: 'uppercase',
                marginTop: '-1px',
              }}
            >
              CHILE
            </span>
          </button>

          {/* Desktop links */}
          <ul
            style={{
              display: 'none',
              listStyle: 'none',
              gap: '2.25rem',
              alignItems: 'center',
            }}
            className="desktop-nav"
            role="list"
          >
            {links.map((link) => {
              const isActive = activeSection === link.href.replace('#', '')
              return (
                <li key={link.href}>
                  <button
                    onClick={() => handleLink(link.href)}
                    className={`navbar-link${isActive ? ' active' : ''}`}
                    aria-current={isActive ? 'page' : undefined}
                  >
                    {link.label}
                  </button>
                </li>
              )
            })}
          </ul>

          {/* Hamburger */}
          <button
            style={{
              background: 'none',
              border: 'none',
              cursor: 'pointer',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              padding: '0.25rem',
            }}
            className="hamburger-btn"
            onClick={() => setMenuOpen((p) => !p)}
            aria-label={menuOpen ? 'Cerrar menú' : 'Abrir menú'}
            aria-expanded={menuOpen}
          >
            {menuOpen
              ? <X size={22} style={{ color: 'var(--color-text)' }} />
              : <Menu size={22} style={{ color: 'var(--color-text)' }} />
            }
          </button>
        </nav>
      </header>

      {/* Mobile overlay */}
      <div
        style={{
          position: 'fixed',
          inset: 0,
          zIndex: 40,
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          backgroundColor: 'rgba(13,15,14,0.98)',
          opacity: menuOpen ? 1 : 0,
          pointerEvents: menuOpen ? 'auto' : 'none',
          transition: 'opacity 0.25s ease',
        }}
        aria-hidden={!menuOpen}
      >
        <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '2.5rem' }}>
          {links.map((link, i) => {
            const isActive = activeSection === link.href.replace('#', '')
            return (
              <button
                key={link.href}
                onClick={() => handleLink(link.href)}
                style={{
                  background: 'none',
                  border: 'none',
                  cursor: 'pointer',
                  fontFamily: "'Playfair Display', serif",
                  fontSize: '1.75rem',
                  fontWeight: 700,
                  color: isActive ? 'var(--color-accent)' : 'var(--color-white)',
                  transform: menuOpen ? 'translateY(0)' : 'translateY(16px)',
                  transition: `transform 0.3s ease ${i * 0.06}s, color 0.2s ease`,
                }}
              >
                {link.label}
              </button>
            )
          })}
        </div>
      </div>

      <style>{`
        @media (min-width: 768px) {
          .desktop-nav { display: flex !important; }
          .hamburger-btn { display: none !important; }
        }
      `}</style>
    </>
  )
}
