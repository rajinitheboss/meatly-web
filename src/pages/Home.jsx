import Header from '@/components/layout/Header'
import Footer from '@/components/layout/Footer'
import Hero from '@/components/home/Hero'
import TrustBadges from '@/components/home/TrustBadges'
import HowItWorks from '@/components/home/HowItWorks'
import BuildYourBox from '@/components/home/BuildYourBox'
import Testimonials from '@/components/home/Testimonials'

export default function Home() {
  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <main className="flex-1">
        <Hero />
        <TrustBadges />
        <HowItWorks />
        <BuildYourBox />
        <Testimonials />
      </main>
      <Footer />
    </div>
  )
}
