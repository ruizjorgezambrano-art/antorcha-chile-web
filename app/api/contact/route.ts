import { NextRequest, NextResponse } from 'next/server'
import { Resend } from 'resend'
import { z } from 'zod'

const schema = z.object({
  nombre: z.string().min(2),
  empresa: z.string().min(2),
  cargo: z.string().optional(),
  email: z.string().email(),
  mensaje: z.string().min(20),
})

const rateMap = new Map<string, { count: number; resetAt: number }>()
const RATE_LIMIT = 5
const WINDOW_MS = 10 * 60 * 1000

function checkRateLimit(ip: string): boolean {
  const now = Date.now()
  const entry = rateMap.get(ip)

  if (!entry || now > entry.resetAt) {
    rateMap.set(ip, { count: 1, resetAt: now + WINDOW_MS })
    return true
  }

  if (entry.count >= RATE_LIMIT) return false

  entry.count += 1
  return true
}

function notificationHtml(data: z.infer<typeof schema>): string {
  const timestamp = new Date().toLocaleString('es-CL', {
    timeZone: 'America/Santiago',
    dateStyle: 'full',
    timeStyle: 'short',
  })

  return `
<!DOCTYPE html>
<html lang="es">
<head>
  <meta charset="UTF-8" />
  <title>Nuevo lead — Antorcha Chile</title>
</head>
<body style="margin:0;padding:0;background:#0D0F0E;font-family:'Helvetica Neue',sans-serif;">
  <table width="100%" cellpadding="0" cellspacing="0" style="background:#0D0F0E;padding:40px 20px;">
    <tr>
      <td align="center">
        <table width="600" cellpadding="0" cellspacing="0" style="background:#1A1D1C;border:1px solid #2C3130;border-radius:2px;overflow:hidden;">
          <tr>
            <td style="padding:24px 32px;border-bottom:3px solid #C8922A;">
              <p style="margin:0;font-size:10px;letter-spacing:0.2em;text-transform:uppercase;color:#C8922A;font-family:'Courier New',monospace;">ANTORCHA CHILE</p>
              <h1 style="margin:8px 0 0;font-size:22px;color:#F5F3EF;font-weight:700;">Nuevo Contacto Recibido</h1>
            </td>
          </tr>
          <tr>
            <td style="padding:32px;">
              <table width="100%" cellpadding="0" cellspacing="0">
                <tr>
                  <td style="padding-bottom:20px;">
                    <p style="margin:0 0 4px;font-size:10px;letter-spacing:0.15em;text-transform:uppercase;color:#8A9290;font-family:'Courier New',monospace;">Nombre</p>
                    <p style="margin:0;font-size:16px;color:#E8E6E1;font-weight:600;">${data.nombre}</p>
                  </td>
                </tr>
                <tr>
                  <td style="padding-bottom:20px;">
                    <p style="margin:0 0 4px;font-size:10px;letter-spacing:0.15em;text-transform:uppercase;color:#8A9290;font-family:'Courier New',monospace;">Empresa / Institución</p>
                    <p style="margin:0;font-size:16px;color:#E8E6E1;font-weight:600;">${data.empresa}</p>
                  </td>
                </tr>
                ${
                  data.cargo
                    ? `<tr><td style="padding-bottom:20px;">
                    <p style="margin:0 0 4px;font-size:10px;letter-spacing:0.15em;text-transform:uppercase;color:#8A9290;font-family:'Courier New',monospace;">Cargo</p>
                    <p style="margin:0;font-size:16px;color:#E8E6E1;">${data.cargo}</p>
                  </td></tr>`
                    : ''
                }
                <tr>
                  <td style="padding-bottom:20px;">
                    <p style="margin:0 0 4px;font-size:10px;letter-spacing:0.15em;text-transform:uppercase;color:#8A9290;font-family:'Courier New',monospace;">Correo electrónico</p>
                    <a href="mailto:${data.email}" style="margin:0;font-size:16px;color:#C8922A;">${data.email}</a>
                  </td>
                </tr>
                <tr>
                  <td style="padding-bottom:0;">
                    <p style="margin:0 0 4px;font-size:10px;letter-spacing:0.15em;text-transform:uppercase;color:#8A9290;font-family:'Courier New',monospace;">Mensaje</p>
                    <p style="margin:0;font-size:15px;color:#E8E6E1;line-height:1.6;background:#0D0F0E;padding:16px;border-left:3px solid #C8922A;">${data.mensaje}</p>
                  </td>
                </tr>
              </table>
            </td>
          </tr>
          <tr>
            <td style="padding:20px 32px;border-top:1px solid #2C3130;">
              <p style="margin:0;font-size:11px;color:#8A9290;font-family:'Courier New',monospace;">${timestamp} · antorchachile.cl</p>
            </td>
          </tr>
        </table>
      </td>
    </tr>
  </table>
</body>
</html>`
}

function confirmationHtml(nombre: string): string {
  return `
<!DOCTYPE html>
<html lang="es">
<head>
  <meta charset="UTF-8" />
  <title>Gracias por contactarnos — Antorcha Chile</title>
</head>
<body style="margin:0;padding:0;background:#0D0F0E;font-family:'Helvetica Neue',sans-serif;">
  <table width="100%" cellpadding="0" cellspacing="0" style="background:#0D0F0E;padding:40px 20px;">
    <tr>
      <td align="center">
        <table width="600" cellpadding="0" cellspacing="0" style="background:#1A1D1C;border:1px solid #2C3130;border-radius:2px;overflow:hidden;">
          <tr>
            <td style="padding:24px 32px;border-bottom:3px solid #C8922A;">
              <p style="margin:0;font-size:10px;letter-spacing:0.2em;text-transform:uppercase;color:#C8922A;font-family:'Courier New',monospace;">ANTORCHA CHILE</p>
              <h1 style="margin:8px 0 0;font-size:22px;color:#F5F3EF;font-weight:700;">Hemos recibido su consulta</h1>
            </td>
          </tr>
          <tr>
            <td style="padding:32px;">
              <p style="margin:0 0 16px;font-size:15px;color:#E8E6E1;line-height:1.7;">Estimado/a <strong>${nombre}</strong>,</p>
              <p style="margin:0 0 16px;font-size:15px;color:#8A9290;line-height:1.7;">
                Gracias por comunicarse con Antorcha Chile. Hemos registrado correctamente su consulta y uno de nuestros especialistas
                se pondrá en contacto con usted a la brevedad.
              </p>
              <p style="margin:0 0 24px;font-size:15px;color:#8A9290;line-height:1.7;">
                Si tiene una consulta urgente, puede contactarnos directamente:
              </p>
              <table cellpadding="0" cellspacing="0">
                <tr>
                  <td style="padding-right:16px;font-size:13px;color:#8A9290;font-family:'Courier New',monospace;">Email</td>
                  <td><a href="mailto:contacto@antorchachile.cl" style="font-size:13px;color:#C8922A;">contacto@antorchachile.cl</a></td>
                </tr>
                <tr>
                  <td style="padding-right:16px;font-size:13px;color:#8A9290;font-family:'Courier New',monospace;">Teléfono</td>
                  <td><a href="tel:+56928033314" style="font-size:13px;color:#C8922A;">+56 9 2803 3314</a></td>
                </tr>
              </table>
            </td>
          </tr>
          <tr>
            <td style="padding:20px 32px;border-top:1px solid #2C3130;">
              <p style="margin:0;font-size:11px;color:#8A9290;font-family:'Courier New',monospace;">Este mensaje fue enviado automáticamente. No responda a este correo.</p>
            </td>
          </tr>
        </table>
      </td>
    </tr>
  </table>
</body>
</html>`
}

export async function POST(req: NextRequest) {
  const ip =
    req.headers.get('x-forwarded-for')?.split(',')[0].trim() ??
    req.headers.get('x-real-ip') ??
    'unknown'

  if (!checkRateLimit(ip)) {
    return NextResponse.json(
      { error: 'Ha excedido el límite de solicitudes. Intente de nuevo en 10 minutos.' },
      { status: 429 }
    )
  }

  let body: unknown
  try {
    body = await req.json()
  } catch {
    return NextResponse.json({ error: 'Solicitud inválida.' }, { status: 400 })
  }

  const parsed = schema.safeParse(body)
  if (!parsed.success) {
    return NextResponse.json(
      { error: 'Los campos del formulario no son válidos.' },
      { status: 422 }
    )
  }

  const data = parsed.data
  const apiKey = process.env.RESEND_API_KEY
  const contactEmail = process.env.CONTACT_EMAIL ?? 'contacto@antorchachile.cl'

  if (!apiKey) {
    return NextResponse.json(
      { error: 'Configuración del servidor incompleta.' },
      { status: 500 }
    )
  }

  const resend = new Resend(apiKey)

  try {
    await Promise.all([
      resend.emails.send({
        from: 'Antorcha Chile <noreply@antorchachile.cl>',
        to: [contactEmail],
        subject: `Nuevo contacto: ${data.nombre} — ${data.empresa}`,
        html: notificationHtml(data),
        replyTo: data.email,
      }),
      resend.emails.send({
        from: 'Antorcha Chile <noreply@antorchachile.cl>',
        to: [data.email],
        subject: 'Hemos recibido su consulta — Antorcha Chile',
        html: confirmationHtml(data.nombre),
      }),
    ])

    return NextResponse.json({ success: true }, { status: 200 })
  } catch {
    return NextResponse.json(
      { error: 'No fue posible enviar el mensaje. Intente de nuevo.' },
      { status: 502 }
    )
  }
}
