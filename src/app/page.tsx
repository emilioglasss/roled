import Navbar from '@/components/Navbar'
import Hero from '@/components/Hero/Hero'
import Stats from '@/components/Stats/Stats'
import Gallery from '@/components/Gallery/Gallery'
import Services from '@/components/Services/Services'
import Testimonials from '@/components/Testimonials/Testimonials'
import Booking from '@/components/Booking/Booking'
import Instagram from '@/components/Instagram/Instagram'
import FAQ from '@/components/FAQ/FAQ'
import Footer from '@/components/Footer'

export default function Home() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <Stats />
        <Gallery />
        <Services />
        <Testimonials />
        <Booking />
        <Instagram />
        <FAQ />
      </main>
      <Footer />
    </>
  )
}
