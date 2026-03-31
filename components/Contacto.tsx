'use client'

import { useState } from 'react'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { z } from 'zod'
import { Send, Loader2, CheckCircle, AlertCircle, Mail, Phone } from 'lucide-react'

const schema = z.object({
  nombre: z.string().min(2, 'El nombre debe tener al menos 2 caracteres'),
  empresa: z.string().min(2, 'El nombre de la empresa es obligatorio'),
  cargo: z.string().optional(),
  email: z.string().email('Ingresa un correo electrónico válido'),
  mensaje: z.string().min(20, 'El mensaje debe tener al menos 20 caracteres'),
})

type FormData = z.infer<typeof schema>
type Status = 'idle' | 'loading' | 'success' | 'error'

export default function Contacto() {
  const [status, setStatus] = useState<Status>('idle')
  const [errorMessage, setErrorMessage] = useState('')

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<FormData>({ resolver: zodResolver(schema) })

  const onSubmit = async (data: FormData) => {
    setStatus('loading')
    setErrorMessage('')
    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data),
      })
      const json = await res.json()
      if (!res.ok) {
        setErrorMessage(json.error ?? 'Error al enviar el formulario.')
        setStatus('error')
        return
      }
      setStatus('success')
      reset()
    } catch {
      setErrorMessage('No se pudo conectar con el servidor. Intenta de nuevo.')
      setStatus('error')
    }
  }

  return (
    <section
      id="contacto"
      aria-labelledby="contacto-heading"
      style={{ backgroundColor: 'var(--color-bg-alt)' }}
    >
      <div className="site-container section-wrap">
        <div className="contacto-grid">
          {/* Left — info */}
          <div style={{ display: 'flex', flexDirection: 'column', justifyContent: 'flex-start' }}>
            <span className="section-label">Contáctenos</span>
            <div className="section-divider" aria-hidden="true" />
            <h2
              id="contacto-heading"
              style={{
                fontFamily: "'Playfair Display', serif",
                fontWeight: 700,
                fontSize: 'clamp(1.75rem, 3vw, 2.4rem)',
                color: 'var(--color-white)',
                lineHeight: 1.15,
              }}
            >
              Inicie una conversación estratégica
            </h2>
            <p
              style={{
                marginTop: '1rem',
                fontSize: '0.95rem',
                lineHeight: 1.8,
                color: 'var(--color-text-muted)',
              }}
            >
              Compartamos su desafío y exploraremos cómo nuestra experiencia puede
              fortalecer sus decisiones.
            </p>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem', marginTop: '2rem' }}>
              <a
                href="mailto:contacto@antorchachile.cl"
                aria-label="Enviar correo a Antorcha Chile"
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '0.875rem',
                  textDecoration: 'none',
                }}
                onMouseEnter={(e) => {
                  const t = e.currentTarget.querySelector<HTMLElement>('.contact-link-text')
                  if (t) t.style.color = 'var(--color-white)'
                }}
                onMouseLeave={(e) => {
                  const t = e.currentTarget.querySelector<HTMLElement>('.contact-link-text')
                  if (t) t.style.color = 'var(--color-text-muted)'
                }}
              >
                <div
                  style={{
                    width: '2.5rem',
                    height: '2.5rem',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    flexShrink: 0,
                    border: '1px solid var(--color-border)',
                    borderRadius: '2px',
                  }}
                  aria-hidden="true"
                >
                  <Mail size={15} style={{ color: 'var(--color-accent)' }} />
                </div>
                <span
                  className="contact-link-text"
                  style={{
                    fontSize: '0.875rem',
                    color: 'var(--color-text-muted)',
                    transition: 'color 0.2s',
                  }}
                >
                  contacto@antorchachile.cl
                </span>
              </a>

              <a
                href="tel:+56928033314"
                aria-label="Llamar a Antorcha Chile"
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '0.875rem',
                  textDecoration: 'none',
                }}
                onMouseEnter={(e) => {
                  const t = e.currentTarget.querySelector<HTMLElement>('.contact-link-text')
                  if (t) t.style.color = 'var(--color-white)'
                }}
                onMouseLeave={(e) => {
                  const t = e.currentTarget.querySelector<HTMLElement>('.contact-link-text')
                  if (t) t.style.color = 'var(--color-text-muted)'
                }}
              >
                <div
                  style={{
                    width: '2.5rem',
                    height: '2.5rem',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    flexShrink: 0,
                    border: '1px solid var(--color-border)',
                    borderRadius: '2px',
                  }}
                  aria-hidden="true"
                >
                  <Phone size={15} style={{ color: 'var(--color-accent)' }} />
                </div>
                <span
                  className="contact-link-text"
                  style={{
                    fontSize: '0.875rem',
                    color: 'var(--color-text-muted)',
                    transition: 'color 0.2s',
                  }}
                >
                  +56 9 2803 3314
                </span>
              </a>
            </div>
          </div>

          {/* Right — form */}
          <div>
            {status === 'success' ? (
              <div
                style={{
                  display: 'flex',
                  flexDirection: 'column',
                  alignItems: 'center',
                  justifyContent: 'center',
                  textAlign: 'center',
                  padding: '4rem 2rem',
                  backgroundColor: 'var(--color-bg)',
                  border: '1px solid var(--color-border)',
                  borderRadius: '2px',
                }}
                role="status"
                aria-live="polite"
              >
                <CheckCircle size={40} style={{ color: '#4ade80', marginBottom: '1.25rem' }} aria-hidden="true" />
                <h3
                  style={{
                    fontFamily: "'Playfair Display', serif",
                    fontWeight: 700,
                    fontSize: '1.5rem',
                    color: 'var(--color-white)',
                    marginBottom: '0.75rem',
                  }}
                >
                  Mensaje enviado con éxito
                </h3>
                <p
                  style={{
                    fontSize: '0.9rem',
                    lineHeight: 1.7,
                    color: 'var(--color-text-muted)',
                    maxWidth: '26rem',
                  }}
                >
                  Hemos recibido su consulta. Nos comunicaremos a la brevedad.
                  Revise su bandeja de entrada para la confirmación.
                </p>
                <button
                  onClick={() => setStatus('idle')}
                  style={{
                    marginTop: '2rem',
                    fontSize: '0.875rem',
                    textDecoration: 'underline',
                    textUnderlineOffset: '4px',
                    color: 'var(--color-accent)',
                    background: 'none',
                    border: 'none',
                    cursor: 'pointer',
                  }}
                >
                  Enviar otro mensaje
                </button>
              </div>
            ) : (
              <form
                onSubmit={handleSubmit(onSubmit)}
                noValidate
                aria-label="Formulario de contacto"
                style={{
                  backgroundColor: 'var(--color-bg)',
                  border: '1px solid var(--color-border)',
                  borderRadius: '2px',
                  padding: '2.25rem',
                }}
              >
                <div className="form-grid-2" style={{ marginBottom: '1.25rem' }}>
                  <div>
                    <label htmlFor="nombre" className="field-label">Nombre *</label>
                    <input
                      id="nombre"
                      type="text"
                      autoComplete="name"
                      {...register('nombre')}
                      className={`field-input${errors.nombre ? ' error' : ''}`}
                      aria-describedby={errors.nombre ? 'nombre-error' : undefined}
                      aria-invalid={!!errors.nombre}
                    />
                    {errors.nombre && (
                      <p id="nombre-error" style={{ marginTop: '0.25rem', fontSize: '0.78rem', color: '#f87171' }} role="alert">
                        {errors.nombre.message}
                      </p>
                    )}
                  </div>
                  <div>
                    <label htmlFor="empresa" className="field-label">Empresa / Institución *</label>
                    <input
                      id="empresa"
                      type="text"
                      autoComplete="organization"
                      {...register('empresa')}
                      className={`field-input${errors.empresa ? ' error' : ''}`}
                      aria-describedby={errors.empresa ? 'empresa-error' : undefined}
                      aria-invalid={!!errors.empresa}
                    />
                    {errors.empresa && (
                      <p id="empresa-error" style={{ marginTop: '0.25rem', fontSize: '0.78rem', color: '#f87171' }} role="alert">
                        {errors.empresa.message}
                      </p>
                    )}
                  </div>
                </div>

                <div className="form-grid-2" style={{ marginBottom: '1.25rem' }}>
                  <div>
                    <label htmlFor="cargo" className="field-label">Cargo</label>
                    <input
                      id="cargo"
                      type="text"
                      autoComplete="organization-title"
                      {...register('cargo')}
                      className="field-input"
                    />
                  </div>
                  <div>
                    <label htmlFor="email" className="field-label">Correo electrónico *</label>
                    <input
                      id="email"
                      type="email"
                      autoComplete="email"
                      {...register('email')}
                      className={`field-input${errors.email ? ' error' : ''}`}
                      aria-describedby={errors.email ? 'email-error' : undefined}
                      aria-invalid={!!errors.email}
                    />
                    {errors.email && (
                      <p id="email-error" style={{ marginTop: '0.25rem', fontSize: '0.78rem', color: '#f87171' }} role="alert">
                        {errors.email.message}
                      </p>
                    )}
                  </div>
                </div>

                <div style={{ marginBottom: '1.5rem' }}>
                  <label htmlFor="mensaje" className="field-label">Mensaje *</label>
                  <textarea
                    id="mensaje"
                    rows={5}
                    {...register('mensaje')}
                    className={`field-input${errors.mensaje ? ' error' : ''}`}
                    style={{ resize: 'vertical' }}
                    aria-describedby={errors.mensaje ? 'mensaje-error' : undefined}
                    aria-invalid={!!errors.mensaje}
                  />
                  {errors.mensaje && (
                    <p id="mensaje-error" style={{ marginTop: '0.25rem', fontSize: '0.78rem', color: '#f87171' }} role="alert">
                      {errors.mensaje.message}
                    </p>
                  )}
                </div>

                {status === 'error' && (
                  <div
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      gap: '0.75rem',
                      marginBottom: '1.25rem',
                      padding: '0.875rem 1rem',
                      backgroundColor: 'rgba(248,113,113,0.08)',
                      border: '1px solid rgba(248,113,113,0.3)',
                      borderRadius: '2px',
                      fontSize: '0.875rem',
                      color: '#f87171',
                    }}
                    role="alert"
                    aria-live="assertive"
                  >
                    <AlertCircle size={16} aria-hidden="true" />
                    {errorMessage}
                  </div>
                )}

                <button
                  type="submit"
                  disabled={status === 'loading'}
                  className="btn-primary"
                  style={{
                    opacity: status === 'loading' ? 0.65 : 1,
                    cursor: status === 'loading' ? 'not-allowed' : 'pointer',
                  }}
                  aria-label="Enviar formulario de contacto"
                >
                  {status === 'loading' ? (
                    <>
                      <Loader2 size={15} className="animate-spin" aria-hidden="true" />
                      Enviando...
                    </>
                  ) : (
                    <>
                      <Send size={15} aria-hidden="true" />
                      Enviar Consulta
                    </>
                  )}
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  )
}
