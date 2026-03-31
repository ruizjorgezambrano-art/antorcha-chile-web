import Navbar from '@/components/Navbar'
import Hero from '@/components/Hero'
import Nosotros from '@/components/Nosotros'
import Servicios from '@/components/Servicios'
import Publicaciones from '@/components/Publicaciones'
import Testimonios from '@/components/Testimonios'
import Contacto from '@/components/Contacto'
import Footer from '@/components/Footer'
import WhatsAppButton from '@/components/WhatsAppButton'

export default function Home() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <Nosotros />
        <Servicios />
        <Publicaciones />
        <Testimonios />
        <Contacto />
      </main>
      <Footer />
      <WhatsAppButton />
    </>
  )
}
