import { Award, MapPin } from 'lucide-react'

const credenciales = [
  { label: 'ANEPE', sublabel: 'Ministerio de Defensa Nacional de Chile' },
  { label: 'UNIANDES', sublabel: 'Ecuador' },
  { label: 'INTELCON', sublabel: 'España' },
]

const badges = [
  'Análisis de Riesgos',
  'Auditoría Internacional',
  'Gestión de RRHH',
  'Consultoría Estratégica',
  'Seguridad Corporativa',
  'Prospectiva Geopolítica',
]

export default function Nosotros() {
  return (
    <section
      id="nosotros"
      aria-labelledby="nosotros-heading"
      style={{ backgroundColor: 'var(--color-bg-alt)' }}
    >
      <div className="site-container section-wrap">
        <div className="nosotros-grid">
          {/* Left column */}
          <div>
            <span className="section-label">Quiénes somos</span>
            <div className="section-divider" aria-hidden="true" />
            <h2
              id="nosotros-heading"
              style={{
                fontFamily: "'Playfair Display', serif",
                fontWeight: 700,
                fontSize: 'clamp(1.75rem, 3.5vw, 2.5rem)',
                color: 'var(--color-white)',
                lineHeight: 1.15,
              }}
            >
              Expertise forjado en tres décadas de práctica internacional
            </h2>
            <p
              style={{
                marginTop: '1.25rem',
                fontSize: '0.95rem',
                lineHeight: 1.85,
                color: 'var(--color-text-muted)',
              }}
            >
              Antorcha Chile nace desde la convicción de que la seguridad y la inteligencia
              estratégica son pilares fundamentales para la toma de decisiones en un mundo
              cada vez más incierto. Nuestra labor integra rigor académico con experiencia
              operativa de alto nivel.
            </p>
            <div
              style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem', marginTop: '2rem' }}
              aria-label="Áreas de expertise"
            >
              {badges.map((badge) => (
                <span
                  key={badge}
                  style={{
                    padding: '0.3rem 0.75rem',
                    fontSize: '0.72rem',
                    fontFamily: "'Figtree', sans-serif",
                    fontWeight: 500,
                    letterSpacing: '0.04em',
                    border: '1px solid var(--color-border)',
                    color: 'var(--color-text-muted)',
                    borderRadius: '2px',
                    backgroundColor: 'rgba(200,146,42,0.04)',
                  }}
                >
                  {badge}
                </span>
              ))}
            </div>
          </div>

          {/* Right column — founder card */}
          <div>
            <div
              style={{
                padding: '2.25rem',
                backgroundColor: 'var(--color-bg)',
                borderLeft: '3px solid var(--color-accent)',
                borderRadius: '2px',
              }}
            >
              <div style={{ display: 'flex', alignItems: 'flex-start', gap: '1rem', marginBottom: '1.25rem' }}>
                <div
                  style={{
                    width: '2.75rem',
                    height: '2.75rem',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    flexShrink: 0,
                    backgroundColor: 'rgba(200,146,42,0.1)',
                    borderRadius: '2px',
                  }}
                  aria-hidden="true"
                >
                  <Award size={20} style={{ color: 'var(--color-accent)' }} strokeWidth={1.5} />
                </div>
                <div>
                  <h3
                    style={{
                      fontFamily: "'Playfair Display', serif",
                      fontWeight: 700,
                      fontSize: '1.15rem',
                      color: 'var(--color-white)',
                      lineHeight: 1.3,
                    }}
                  >
                    Ricardo Flores Masvidal
                  </h3>
                  <p
                    style={{
                      fontFamily: "'Figtree', sans-serif",
                      fontSize: '0.82rem',
                      color: 'var(--color-accent)',
                      marginTop: '0.2rem',
                    }}
                  >
                    Fundador y Director
                  </p>
                </div>
              </div>

              <p
                style={{
                  fontSize: '0.88rem',
                  lineHeight: 1.8,
                  color: 'var(--color-text-muted)',
                }}
              >
                Ingeniero Civil Industrial y Contador Auditor con más de 30 años de
                trayectoria en análisis de riesgos, auditoría, gestión de recursos
                humanos y consultoría internacional.
              </p>

              <div
                style={{
                  marginTop: '1.5rem',
                  paddingTop: '1.5rem',
                  borderTop: '1px solid var(--color-border)',
                }}
              >
                <p
                  style={{
                    fontSize: '0.65rem',
                    fontFamily: "'JetBrains Mono', monospace",
                    letterSpacing: '0.14em',
                    textTransform: 'uppercase',
                    color: 'var(--color-text-muted)',
                    marginBottom: '1rem',
                  }}
                >
                  Participaciones institucionales
                </p>
                <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
                  {credenciales.map((c) => (
                    <li key={c.label} style={{ display: 'flex', alignItems: 'center', gap: '0.625rem' }}>
                      <MapPin
                        size={13}
                        style={{ color: 'var(--color-accent)', flexShrink: 0 }}
                        aria-hidden="true"
                      />
                      <span style={{ fontSize: '0.875rem', fontFamily: "'Figtree', sans-serif" }}>
                        <strong style={{ color: 'var(--color-white)', fontWeight: 600 }}>{c.label}</strong>
                        <span style={{ color: 'var(--color-text-muted)', marginLeft: '0.4rem' }}>
                          — {c.sublabel}
                        </span>
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
