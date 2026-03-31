'use client'

export default function Hero() {
  const scrollTo = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <section
      id="inicio"
      aria-label="Sección de inicio"
      style={{
        position: 'relative',
        minHeight: '100svh',
        display: 'flex',
        alignItems: 'center',
        overflow: 'hidden',
        backgroundColor: 'var(--color-bg)',
      }}
    >
      {/* Background layers */}
      <div style={{ position: 'absolute', inset: 0, zIndex: 0 }}>
        <div
          style={{
            position: 'absolute',
            inset: 0,
            background: 'linear-gradient(135deg, #0D0F0E 0%, #141918 45%, #0D0F0E 100%)',
          }}
        />
        <svg
          style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', opacity: 0.035 }}
          xmlns="http://www.w3.org/2000/svg"
          aria-hidden="true"
        >
          <defs>
            <pattern id="grid-pattern" x="0" y="0" width="60" height="60" patternUnits="userSpaceOnUse">
              <path d="M 60 0 L 0 0 0 60" fill="none" stroke="#C8922A" strokeWidth="0.6" />
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#grid-pattern)" />
        </svg>
        <div
          style={{
            position: 'absolute',
            inset: 0,
            background: 'radial-gradient(ellipse 70% 60% at 55% 50%, rgba(200,146,42,0.07) 0%, transparent 70%)',
          }}
        />
      </div>

      {/* Content */}
      <div
        className="site-container"
        style={{
          position: 'relative',
          zIndex: 10,
          width: '100%',
          paddingTop: '8rem',
          paddingBottom: '6rem',
        }}
      >
        <div style={{ maxWidth: '44rem' }}>
          <p className="section-label animate-fade-in-up" style={{ marginBottom: '1.75rem' }}>
            Inteligencia · Seguridad · Prospectiva
          </p>

          <div
            className="animate-fade-in-up-delay-1"
            style={{ display: 'flex', alignItems: 'stretch', gap: '1.25rem' }}
          >
            <span className="accent-bar" aria-hidden="true" />
            <h1
              style={{
                fontFamily: "'Playfair Display', serif",
                fontWeight: 900,
                fontSize: 'clamp(2.5rem, 5.5vw, 4.25rem)',
                lineHeight: 1.08,
                color: 'var(--color-white)',
                letterSpacing: '-0.01em',
              }}
            >
              Consultora especializada en inteligencia, seguridad y prospectiva{' '}
              <span style={{ color: 'var(--color-accent)' }}>estratégica.</span>
            </h1>
          </div>

          <p
            className="animate-fade-in-up-delay-2"
            style={{
              marginTop: '1.75rem',
              fontSize: '1.05rem',
              lineHeight: 1.8,
              color: 'var(--color-text-muted)',
              fontFamily: "'Figtree', sans-serif",
              fontWeight: 300,
              maxWidth: '36rem',
            }}
          >
            Acompañamos a instituciones y empresas en la evaluación de riesgos, el diseño
            de estrategias y la toma de decisiones críticas en un entorno global dinámico.
          </p>

          <div
            className="animate-fade-in-up-delay-3"
            style={{ display: 'flex', flexWrap: 'wrap', gap: '1rem', marginTop: '2.5rem' }}
          >
            <button
              onClick={() => scrollTo('servicios')}
              className="btn-primary"
              aria-label="Explorar servicios de Antorcha Chile"
            >
              Explorar Servicios
            </button>
            <button
              onClick={() => scrollTo('contacto')}
              className="btn-secondary"
              aria-label="Iniciar conversación con Antorcha Chile"
            >
              Iniciar Conversación
            </button>
          </div>
        </div>

        {/* Scroll indicator */}
        <div className="scroll-indicator" aria-hidden="true">
          <span>scroll</span>
          <div className="scroll-indicator-line" />
        </div>
      </div>
    </section>
  )
}
