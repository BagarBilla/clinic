import HeroSection from './components/HeroSection'
import BookingSection from './components/BookingSection'
import ServicesSection from './components/ServicesSection'
import StatsSection from './components/StatsSection'
import ContactSection from './components/ContactSection'
import Footer from './components/Footer'

function App() {
  return (
    <div className="min-h-screen bg-slate-50 text-slate-900">
      <HeroSection />
      <main className="mx-auto w-full max-w-7xl px-6 pb-20 pt-16 sm:px-8 lg:px-10">
        <StatsSection />
        <BookingSection />
        <ServicesSection />
        <ContactSection />
      </main>
      <Footer />
    </div>
  )
}

export default App
