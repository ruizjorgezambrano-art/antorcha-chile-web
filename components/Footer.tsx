'use client'

import { Mail, Phone } from 'lucide-react'

const navLinks = [
  { label: 'Inicio',        href: '#inicio' },
  { label: 'Nosotros',     href: '#nosotros' },
  { label: 'Servicios',    href: '#servicios' },
  { label: 'Publicaciones',href: '#publicaciones' },
  { label: 'Contacto',     href: '#contacto' },
]

export default function Footer() {
  const year = new Date().getFullYear()

  return (
    <footer
      aria-label="Pie de página"
      style={{
        backgroundColor: 'var(--color-bg)',
        borderTop: '1px solid var(--color-border)',
        paddingBottom: '5rem', /* room for WhatsApp button */
      }}
    >
      <div className="site-container" style={{ paddingTop: '4rem', paddingBottom: '2rem' }}>
        <div className="footer-grid" style={{ marginBottom: '3rem' }}>
          {/* Brand */}
          <div>
            <div style={{ marginBottom: '1rem' }}>
              <span
                style={{
                  display: 'block',
                  fontFamily: "'Playfair Display', serif",
                  fontWeight: 700,
                  fontSize: '1.1rem',
                  color: 'var(--color-white)',
                  letterSpacing: '0.1em',
                }}
              >
                ANTORCHA
              </span>
              <span
                style={{
                  display: 'block',
                  fontFamily: "'Figtree', sans-serif",
                  fontWeight: 500,
                  fontSize: '0.58rem',
                  color: 'var(--color-accent)',
                  letterSpacing: '0.38em',
                  textTransform: 'uppercase',
                  marginTop: '-2px',
                }}
              >
                CHILE
              </span>
            </div>
            <p
              style={{
                fontSize: '0.875rem',
                lineHeight: 1.75,
                color: 'var(--color-text-muted)',
                maxWidth: '22rem',
              }}
            >
              Consultora especializada en inteligencia, seguridad y prospectiva
              estratégica para empresas e instituciones.
            </p>
          </div>

          {/* Navigation */}
          <div>
            <p
              style={{
                fontSize: '0.65rem',
                fontFamily: "'JetBrains Mono', monospace",
                letterSpacing: '0.16em',
                textTransform: 'uppercase',
                color: 'var(--color-accent)',
                marginBottom: '1.5rem',
              }}
            >
              Navegación
            </p>
            <nav aria-label="Navegación pie de página">
              <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
                {navLinks.map((link) => (
                  <li key={link.href}>
                    <a
                      href={link.href}
                      style={{
                        fontSize: '0.875rem',
                        color: 'var(--color-text-muted)',
                        textDecoration: 'none',
                        transition: 'color 0.2s',
                      }}
                      onMouseEnter={(e) => ((e.currentTarget as HTMLAnchorElement).style.color = 'var(--color-white)')}
                      onMouseLeave={(e) => ((e.currentTarget as HTMLAnchorElement).style.color = 'var(--color-text-muted)')}
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </nav>
          </div>

          {/* Contact */}
          <div>
            <p
              style={{
                fontSize: '0.65rem',
                fontFamily: "'JetBrains Mono', monospace",
                letterSpacing: '0.16em',
                textTransform: 'uppercase',
                color: 'var(--color-accent)',
                marginBottom: '1.5rem',
              }}
            >
              Contacto
            </p>
            <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '1rem' }}>
              <li>
                <a
                  href="mailto:contacto@antorchachile.cl"
                  aria-label="Correo de contacto"
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '0.625rem',
                    fontSize: '0.875rem',
                    color: 'var(--color-text-muted)',
                    textDecoration: 'none',
                    transition: 'color 0.2s',
                  }}
                  onMouseEnter={(e) => ((e.currentTarget as HTMLAnchorElement).style.color = 'var(--color-white)')}
                  onMouseLeave={(e) => ((e.currentTarget as HTMLAnchorElement).style.color = 'var(--color-text-muted)')}
                >
                  <Mail size={13} style={{ color: 'var(--color-accent)', flexShrink: 0 }} aria-hidden="true" />
                  contacto@antorchachile.cl
                </a>
              </li>
              <li>
                <a
                  href="tel:+56928033314"
                  aria-label="Teléfono de contacto"
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '0.625rem',
                    fontSize: '0.875rem',
                    color: 'var(--color-text-muted)',
                    textDecoration: 'none',
                    transition: 'color 0.2s',
                  }}
                  onMouseEnter={(e) => ((e.currentTarget as HTMLAnchorElement).style.color = 'var(--color-white)')}
                  onMouseLeave={(e) => ((e.currentTarget as HTMLAnchorElement).style.color = 'var(--color-text-muted)')}
                >
                  <Phone size={13} style={{ color: 'var(--color-accent)', flexShrink: 0 }} aria-hidden="true" />
                  +56 9 2803 3314
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom bar */}
        <div
          style={{
            display: 'flex',
            flexDirection: 'row',
            flexWrap: 'wrap',
            alignItems: 'center',
            justifyContent: 'space-between',
            gap: '1rem',
            paddingTop: '2rem',
            borderTop: '1px solid var(--color-border)',
          }}
        >
          <p
            style={{
              fontSize: '0.72rem',
              fontFamily: "'JetBrains Mono', monospace",
              color: 'var(--color-text-muted)',
            }}
          >
            © {year} Antorcha Chile. Todos los derechos reservados.
          </p>
          <p
            style={{
              fontSize: '0.72rem',
              fontFamily: "'JetBrains Mono', monospace",
              color: 'var(--color-text-muted)',
            }}
          >
            Santiago, Chile
          </p>
        </div>
      </div>
    </footer>
  )
}
