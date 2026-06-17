import Navbar from '@/components/Navbar'
import Hero from '@/components/Hero'
import Services from '@/components/Services'
import InfoStrip from '@/components/InfoStrip'
import About from '@/components/About'
import Conseils from '@/components/Conseils'
import ContactForm from '@/components/ContactForm'
import CTA from '@/components/CTA'
import Footer from '@/components/Footer'

export default function Home() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <Services />
        <InfoStrip />
        <About />
        <Conseils />
        <ContactForm />
        <CTA />
      </main>
      <Footer />
    </>
  )
}
