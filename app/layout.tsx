import type { Metadata } from 'next'
import Script from 'next/script'
import './globals.css'

export const metadata: Metadata = {
  metadataBase: new URL('https://antorchachile.cl'),
  title: 'Antorcha Chile | Inteligencia Estratégica y Seguridad',
  description:
    'Consultora especializada en inteligencia, seguridad y prospectiva estratégica para empresas e instituciones en Chile y América Latina.',
  keywords:
    'inteligencia estratégica Chile, consultoría seguridad, prospectiva geopolítica, análisis de riesgos, crimen organizado, ciberseguridad',
  authors: [{ name: 'Antorcha Chile' }],
  creator: 'Antorcha Chile',
  openGraph: {
    type: 'website',
    locale: 'es_CL',
    url: 'https://antorchachile.cl',
    siteName: 'Antorcha Chile',
    title: 'Antorcha Chile | Inteligencia Estratégica y Seguridad',
    description:
      'Consultora especializada en inteligencia, seguridad y prospectiva estratégica para empresas e instituciones en Chile y América Latina.',
    images: [
      {
        url: '/og-image.jpg',
        width: 1200,
        height: 630,
        alt: 'Antorcha Chile',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Antorcha Chile | Inteligencia Estratégica y Seguridad',
    description:
      'Consultora especializada en inteligencia, seguridad y prospectiva estratégica.',
    images: ['/og-image.jpg'],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
    },
  },
  alternates: {
    canonical: 'https://antorchachile.cl',
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  const gaId = process.env.NEXT_PUBLIC_GA_ID

  return (
    <html lang="es" className="dark">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Playfair+Display:wght@400;700;900&family=Figtree:wght@300;400;500;600&family=JetBrains+Mono:wght@400;500&display=swap"
          rel="stylesheet"
        />
      </head>
      <body>
        {gaId && (
          <>
            <Script
              src={`https://www.googletagmanager.com/gtag/js?id=${gaId}`}
              strategy="afterInteractive"
            />
            <Script id="ga4-init" strategy="afterInteractive">
              {`
                window.dataLayer = window.dataLayer || [];
                function gtag(){dataLayer.push(arguments);}
                gtag('js', new Date());
                gtag('config', '${gaId}');
              `}
            </Script>
          </>
        )}
        {children}
      </body>
    </html>
  )
}
