import Hero from '@/components/Hero'
import Benefits from '@/components/Benefits'
import Services from '@/components/Services'
import WorkScope from '@/components/WorkScope'
import ContactForm from '@/components/ContactForm'
import Footer from '@/components/Footer'

export default function Home() {
  return (
    <main>
      <Hero />
      <Benefits />
      <Services />
      <WorkScope />
      <ContactForm />
      <Footer />
    </main>
  )
}
