import { Star } from 'lucide-react'

const testimonios = [
  {
    author: 'Director de Seguridad',
    role: 'Corporación Multinacional',
    text: 'La precisión en sus análisis de riesgo y geopolítica ha sido fundamental para nuestras decisiones de alta dirección regional. Antorcha Chile posee un nivel excepcional de profesionalismo.',
  },
  {
    author: 'Alto Mando',
    role: 'Institución Gubernamental',
    text: 'Implementamos nuevas políticas operativas y preventivas en base a la consultoría estratégica de Ricardo y su equipo. Totalmente recomendados para organizaciones de gran escala que manejan crisis.',
  },
  {
    author: 'CEO',
    role: 'Empresa de Logística Naval',
    text: 'Un equipo con visión de futuro y rigor técnico. Su evaluación de amenazas transnacionales brindó garantías operativas y blindó nuestra cadena de suministro en el Cono Sur.',
  }
]

export default function Testimonios() {
  return (
    <section 
      id="testimonios" 
      aria-labelledby="testimonios-heading"
      style={{
        backgroundColor: 'var(--color-bg)',
        paddingTop: 'var(--section-py)',
        paddingBottom: 'var(--section-py)'
      }}
    >
      <div className="site-container">
        <h2 
          id="testimonios-heading"
          style={{
            fontFamily: "'Playfair Display', serif",
            fontWeight: 700,
            fontSize: 'clamp(2rem, 4vw, 2.75rem)',
            color: 'var(--color-white)',
            marginBottom: '3.5rem',
            textAlign: 'center'
          }}
        >
          Lo que dicen <span style={{ color: 'var(--color-accent)' }}>nuestros clientes</span>
        </h2>

        <div className="testimonios-grid">
          {testimonios.map((t, i) => (
            <div key={i} className="testimonial-card">
              <div style={{ display: 'flex', gap: '0.25rem', marginBottom: '1.5rem' }}>
                {[1,2,3,4,5].map(star => (
                   <Star key={star} size={16} fill="var(--color-accent)" color="var(--color-accent)" />
                ))}
              </div>
              <p style={{
                fontFamily: "'Figtree', sans-serif",
                fontSize: '1rem',
                color: 'var(--color-text)',
                lineHeight: 1.6,
                marginBottom: '2rem',
                fontStyle: 'italic'
              }}>
                "{t.text}"
              </p>
              <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', marginTop: 'auto' }}>
                <div style={{
                  width: '42px',
                  height: '42px',
                  borderRadius: '50%',
                  backgroundColor: 'var(--color-bg)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  border: '1px solid var(--color-border)',
                  color: 'var(--color-accent)',
                  fontWeight: 600,
                  fontSize: '1.2rem',
                  fontFamily: "'Playfair Display', serif"
                }}>
                  {t.author.charAt(0)}
                </div>
                <div>
                  <h4 style={{ 
                    fontFamily: "'Figtree', sans-serif", 
                    fontWeight: 600, 
                    color: 'var(--color-white)',
                    fontSize: '0.95rem'
                  }}>
                    {t.author}
                  </h4>
                  <span style={{
                    fontFamily: "'Figtree', sans-serif",
                    fontSize: '0.75rem',
                    color: 'var(--color-text)',
                    textTransform: 'uppercase',
                    letterSpacing: '0.05em'
                  }}>
                    {t.role}
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
