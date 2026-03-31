# Antorcha Chile — Sitio Web Institucional

Sitio web institucional para Antorcha Chile, consultora de inteligencia estratégica, seguridad y prospectiva geopolítica.

## Stack

- **Framework**: Next.js 16 con App Router y TypeScript
- **Estilos**: Tailwind CSS v4
- **Formularios**: React Hook Form + Zod
- **Email**: Resend
- **Analytics**: Google Analytics 4
- **Hosting**: Vercel

## Instalación local

```bash
# 1. Instalar dependencias
npm install

# 2. Configurar variables de entorno
# Editar .env.local con las claves reales (ver sección Variables de entorno)

# 3. Iniciar servidor de desarrollo
npm run dev
```

Abrir [http://localhost:3000](http://localhost:3000) en el navegador.

## Variables de entorno

Editar el archivo `.env.local` con los siguientes valores:

| Variable | Descripción |
|---|---|
| `RESEND_API_KEY` | API key de [Resend](https://resend.com) para el envío de emails |
| `NEXT_PUBLIC_GA_ID` | ID de propiedad de Google Analytics 4 (ej: `G-XXXXXXXXXX`) |
| `CONTACT_EMAIL` | Dirección donde llegan las notificaciones de leads |
| `NEXT_PUBLIC_SITE_URL` | URL pública del sitio (sin slash final) |

> **Importante**: Para que el formulario de contacto envíe emails, el dominio `antorchachile.cl` debe estar verificado en Resend y el campo `from` de los emails debe coincidir con ese dominio. En modo de pruebas, usar `onboarding@resend.dev` como remitente.

## Configurar Resend

1. Crear cuenta en [resend.com](https://resend.com)
2. Agregar y verificar el dominio `antorchachile.cl` en el panel de Resend (añadir registros DNS TXT y MX)
3. Crear una API Key en Settings → API Keys
4. Pegar la key en `RESEND_API_KEY`

## Deploy en Vercel

```bash
# Opción 1: CLI de Vercel
npm i -g vercel
vercel

# Opción 2: Importar desde GitHub
# 1. Subir el repositorio a GitHub
# 2. En vercel.com → New Project → seleccionar el repositorio
# 3. Configurar las variables de entorno en el panel de Vercel
# 4. Deploy
```

### Variables de entorno en Vercel

En el panel de Vercel → Settings → Environment Variables, agregar las mismas variables que en `.env.local`:

- `RESEND_API_KEY`
- `NEXT_PUBLIC_GA_ID`
- `CONTACT_EMAIL`
- `NEXT_PUBLIC_SITE_URL`

## Estructura del proyecto

```
antorcha-temp/
├── app/
│   ├── api/
│   │   └── contact/
│   │       └── route.ts        # API Route — formulario + Resend
│   ├── globals.css             # Variables CSS, reset, animaciones
│   ├── layout.tsx              # Layout raíz + metadata SEO + GA4
│   └── page.tsx                # Página principal
├── components/
│   ├── Navbar.tsx              # Navbar sticky con scroll activo
│   ├── Hero.tsx                # Hero con CTA
│   ├── Nosotros.tsx            # Sección fundador y credenciales
│   ├── Servicios.tsx           # Grid de servicios con hover
│   ├── Publicaciones.tsx       # Publicaciones + timeline congresos
│   ├── Contacto.tsx            # Formulario con validación
│   ├── Footer.tsx              # Footer
│   └── WhatsAppButton.tsx      # Botón flotante WhatsApp
├── public/
│   └── og-image.jpg            # Imagen Open Graph (agregar manualmente)
└── .env.local                  # Variables de entorno locales
```

## SEO

Los metadatos están configurados en `app/layout.tsx` incluyendo:
- Title y description
- Open Graph para redes sociales
- Twitter Card
- Canonical URL
- Keywords

Para agregar la imagen Open Graph, colocar un archivo `og-image.jpg` (1200×630px) en la carpeta `public/`.

## Personalización

- **Colores**: editar las variables CSS en `app/globals.css` bajo `:root`
- **Contenido**: los datos de servicios, publicaciones y congresos están como constantes en cada componente
- **Email**: los templates HTML de notificación y confirmación están en `app/api/contact/route.ts`
