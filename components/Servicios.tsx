'use client'

import { Shield, Globe, Building2, Users, BookOpen, Search } from 'lucide-react'

const servicios = [
  {
    id: 'inteligencia',
    titulo: 'Análisis de Inteligencia y Prospectiva',
    descripcion: 'Informes estratégicos, evaluación de escenarios y producción de inteligencia para la toma de decisiones.',
    Icon: Search,
  },
  {
    id: 'seguridad',
    titulo: 'Seguridad y Amenazas Transnacionales',
    descripcion: 'Identificación de riesgos vinculados al crimen organizado, terrorismo y ciberseguridad avanzada.',
    Icon: Shield,
  },
  {
    id: 'relaciones',
    titulo: 'Consultoría en Relaciones Internacionales',
    descripcion: 'Asesoría en dinámicas geopolíticas, diplomacia y organismos multilaterales.',
    Icon: Globe,
  },
  {
    id: 'empresarial',
    titulo: 'Inteligencia Empresarial y Corporativa',
    descripcion: 'Gestión de riesgos y asesoría estratégica para empresas que operan en entornos complejos.',
    Icon: Building2,
  },
  {
    id: 'capacitacion',
    titulo: 'Capacitación y Talleres',
    descripcion: 'Formación de profesionales en análisis de riesgos, seguridad internacional y prospectiva estratégica.',
    Icon: Users,
  },
  {
    id: 'investigacion',
    titulo: 'Investigación y Análisis Documental',
    descripcion: 'Producción académica y técnica orientada a la comprensión profunda de fenómenos geopolíticos y de seguridad.',
    Icon: BookOpen,
  },
]

export default function Servicios() {
  return (
    <section
      id="servicios"
      aria-labelledby="servicios-heading"
      style={{ backgroundColor: 'var(--color-bg)' }}
    >
      <div className="site-container section-wrap">
        <div style={{ marginBottom: '3.5rem' }}>
          <span className="section-label">Áreas de práctica</span>
          <div className="section-divider" aria-hidden="true" />
          <h2
            id="servicios-heading"
            style={{
              fontFamily: "'Playfair Display', serif",
              fontWeight: 700,
              fontSize: 'clamp(1.75rem, 3.5vw, 2.5rem)',
              color: 'var(--color-white)',
              lineHeight: 1.15,
              maxWidth: '30rem',
            }}
          >
            Servicios Especializados
          </h2>
          <p
            style={{
              marginTop: '0.875rem',
              fontSize: '0.95rem',
              lineHeight: 1.8,
              color: 'var(--color-text-muted)',
              maxWidth: '38rem',
            }}
          >
            Diseñados para organizaciones que enfrentan entornos de alta complejidad y
            requieren inteligencia accionable.
          </p>
        </div>

        <div className="services-grid">
          {servicios.map(({ id, titulo, descripcion, Icon }) => (
            <article
              key={id}
              className="service-card"
              aria-label={titulo}
            >
              <div
                style={{
                  width: '2.5rem',
                  height: '2.5rem',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  border: '1px solid var(--color-border)',
                  borderRadius: '2px',
                  marginBottom: '1.25rem',
                }}
                aria-hidden="true"
              >
                <Icon size={18} style={{ color: 'var(--color-accent)' }} strokeWidth={1.5} />
              </div>
              <h3
                style={{
                  fontFamily: "'Playfair Display', serif",
                  fontWeight: 700,
                  fontSize: '1.05rem',
                  color: 'var(--color-white)',
                  lineHeight: 1.3,
                  marginBottom: '0.75rem',
                }}
              >
                {titulo}
              </h3>
              <p
                style={{
                  fontSize: '0.875rem',
                  lineHeight: 1.75,
                  color: 'var(--color-text-muted)',
                }}
              >
                {descripcion}
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
