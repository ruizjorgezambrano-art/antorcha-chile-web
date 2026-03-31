'use client'

import { ExternalLink, CalendarDays } from 'lucide-react'

const publicaciones = [
  {
    titulo: 'El rol de Estados Unidos y China en el orden internacional',
    tipo: 'Análisis',
    url: 'https://academia.edu',
  },
  {
    titulo: 'Chile y el control estratégico del Estrecho de Magallanes',
    tipo: 'Artículo',
    url: 'https://academia.edu',
  },
  {
    titulo: 'El radicalismo islámico en América Latina',
    tipo: 'Investigación',
    url: 'https://academia.edu',
  },
]

const congresos = [
  {
    año: '2024',
    institucion: 'INTELCON',
    pais: 'España',
    descripcion: 'Congreso Internacional de Inteligencia',
  },
  {
    año: '2023',
    institucion: 'UNIANDES',
    pais: 'Ecuador',
    descripcion: 'Seminario de Seguridad Regional',
  },
  {
    año: '2022',
    institucion: 'ANEPE',
    pais: 'Chile',
    descripcion: 'Academia Nacional de Estudios Políticos y Estratégicos',
  },
]

export default function Publicaciones() {
  return (
    <section
      id="publicaciones"
      aria-labelledby="publicaciones-heading"
      style={{ backgroundColor: 'var(--color-bg)' }}
    >
      <div className="site-container section-wrap">
        <div style={{ marginBottom: '3.5rem' }}>
          <span className="section-label">Producción intelectual</span>
          <div className="section-divider" aria-hidden="true" />
          <h2
            id="publicaciones-heading"
            style={{
              fontFamily: "'Playfair Display', serif",
              fontWeight: 700,
              fontSize: 'clamp(1.75rem, 3.5vw, 2.5rem)',
              color: 'var(--color-white)',
              lineHeight: 1.15,
            }}
          >
            Publicaciones y Participaciones
          </h2>
        </div>

        <div className="pub-grid">
          {/* Publicaciones académicas */}
          <div>
            <p
              style={{
                fontSize: '0.65rem',
                fontFamily: "'JetBrains Mono', monospace",
                letterSpacing: '0.16em',
                textTransform: 'uppercase',
                color: 'var(--color-accent)',
                marginBottom: '2rem',
              }}
            >
              Publicaciones académicas
            </p>
            <ul style={{ listStyle: 'none' }}>
              {publicaciones.map((pub, i) => (
                <li
                  key={i}
                  style={{ borderTop: '1px solid var(--color-border)' }}
                >
                  <a
                    href={pub.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`Leer publicación: ${pub.titulo}`}
                    style={{
                      display: 'flex',
                      alignItems: 'flex-start',
                      justifyContent: 'space-between',
                      gap: '1rem',
                      padding: '1.5rem 0',
                      textDecoration: 'none',
                    }}
                    onMouseEnter={(e) => {
                      const title = e.currentTarget.querySelector<HTMLElement>('.pub-title')
                      const icon = e.currentTarget.querySelector<HTMLElement>('.pub-icon')
                      if (title) title.style.color = 'var(--color-white)'
                      if (icon) icon.style.opacity = '1'
                    }}
                    onMouseLeave={(e) => {
                      const title = e.currentTarget.querySelector<HTMLElement>('.pub-title')
                      const icon = e.currentTarget.querySelector<HTMLElement>('.pub-icon')
                      if (title) title.style.color = 'var(--color-text)'
                      if (icon) icon.style.opacity = '0'
                    }}
                  >
                    <div style={{ flex: 1 }}>
                      <span
                        style={{
                          display: 'inline-block',
                          fontSize: '0.6rem',
                          fontFamily: "'JetBrains Mono', monospace",
                          letterSpacing: '0.12em',
                          textTransform: 'uppercase',
                          color: 'var(--color-accent)',
                          border: '1px solid var(--color-border)',
                          padding: '0.2rem 0.5rem',
                          borderRadius: '2px',
                          marginBottom: '0.625rem',
                        }}
                      >
                        {pub.tipo}
                      </span>
                      <p
                        className="pub-title"
                        style={{
                          fontFamily: "'Playfair Display', serif",
                          fontSize: '0.95rem',
                          lineHeight: 1.45,
                          color: 'var(--color-text)',
                          transition: 'color 0.2s',
                        }}
                      >
                        {pub.titulo}
                      </p>
                    </div>
                    <ExternalLink
                      size={15}
                      className="pub-icon"
                      style={{
                        color: 'var(--color-accent)',
                        opacity: 0,
                        flexShrink: 0,
                        marginTop: '0.2rem',
                        transition: 'opacity 0.2s',
                      }}
                      aria-hidden="true"
                    />
                  </a>
                </li>
              ))}
              <li style={{ borderTop: '1px solid var(--color-border)' }} />
            </ul>
          </div>

          {/* Timeline de congresos */}
          <div>
            <p
              style={{
                fontSize: '0.65rem',
                fontFamily: "'JetBrains Mono', monospace",
                letterSpacing: '0.16em',
                textTransform: 'uppercase',
                color: 'var(--color-accent)',
                marginBottom: '2rem',
              }}
            >
              Congresos y seminarios
            </p>
            <div style={{ position: 'relative' }} role="list" aria-label="Historial de congresos">
              {/* Timeline vertical line */}
              <div
                style={{
                  position: 'absolute',
                  left: '3.75rem',
                  top: 0,
                  bottom: 0,
                  width: '1px',
                  backgroundColor: 'var(--color-border)',
                }}
                aria-hidden="true"
              />
              <div style={{ display: 'flex', flexDirection: 'column', gap: '2.25rem' }}>
                {congresos.map((c, i) => (
                  <div
                    key={i}
                    role="listitem"
                    style={{ display: 'flex', alignItems: 'flex-start', gap: '1.5rem' }}
                  >
                    <div
                      style={{
                        width: '3.5rem',
                        textAlign: 'right',
                        flexShrink: 0,
                        fontFamily: "'JetBrains Mono', monospace",
                        fontSize: '0.875rem',
                        fontWeight: 500,
                        color: 'var(--color-accent)',
                        paddingTop: '0.15rem',
                      }}
                      aria-label={`Año ${c.año}`}
                    >
                      {c.año}
                    </div>
                    <div style={{ position: 'relative', paddingLeft: '1.25rem', paddingTop: '0.15rem' }}>
                      <div
                        style={{
                          position: 'absolute',
                          left: '-0.25rem',
                          top: '0.45rem',
                          width: '0.5rem',
                          height: '0.5rem',
                          borderRadius: '50%',
                          backgroundColor: 'var(--color-accent)',
                        }}
                        aria-hidden="true"
                      />
                      <p
                        style={{
                          fontFamily: "'Playfair Display', serif",
                          fontSize: '0.95rem',
                          lineHeight: 1.4,
                          color: 'var(--color-white)',
                          marginBottom: '0.35rem',
                        }}
                      >
                        {c.descripcion}
                      </p>
                      <p
                        style={{
                          display: 'flex',
                          alignItems: 'center',
                          gap: '0.4rem',
                          fontSize: '0.8rem',
                          color: 'var(--color-text-muted)',
                        }}
                      >
                        <CalendarDays size={12} aria-hidden="true" />
                        {c.institucion} · {c.pais}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
