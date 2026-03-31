'use client'

import { useState } from 'react'
import { MessageCircle, X } from 'lucide-react'

const PHONE = '56928033314'
const MESSAGE = encodeURIComponent(
  'Hola, me interesa conocer más sobre los servicios de Antorcha Chile.'
)
const WHATSAPP_URL = `https://wa.me/${PHONE}?text=${MESSAGE}`

export default function WhatsAppButton() {
  const [hovered, setHovered] = useState(false)

  return (
    <div
      className="fixed bottom-6 right-6 z-50 flex items-center gap-3"
      style={{ pointerEvents: 'none' }}
    >
      {hovered && (
        <div
          className="text-sm px-4 py-2 shadow-lg"
          style={{
            backgroundColor: 'var(--color-bg-alt)',
            border: '1px solid var(--color-border)',
            color: 'var(--color-text)',
            fontFamily: "'Figtree', sans-serif",
            borderRadius: '2px',
            whiteSpace: 'nowrap',
            pointerEvents: 'auto',
            animation: 'fadeIn 0.2s ease',
          }}
          aria-hidden="true"
        >
          Escribir por WhatsApp
        </div>
      )}
      <a
        href={WHATSAPP_URL}
        target="_blank"
        rel="noopener noreferrer"
        className="flex items-center justify-center w-14 h-14 shadow-lg transition-transform duration-200 hover:scale-105 focus:outline-none focus:ring-2 focus:ring-offset-2"
        onMouseEnter={() => setHovered(true)}
        onMouseLeave={() => setHovered(false)}
        aria-label="Contactar por WhatsApp"
        title="Contactar por WhatsApp"
        style={{
          backgroundColor: '#25D366',
          borderRadius: '50%',
          pointerEvents: 'auto',
        }}
      >
        <MessageCircle size={26} color="#fff" strokeWidth={2} aria-hidden="true" />
      </a>
    </div>
  )
}
