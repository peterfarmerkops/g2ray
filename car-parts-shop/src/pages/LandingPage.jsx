import Header from '../components/Header'
import Hero from '../components/Hero'
import Features from '../components/Features'
import Categories from '../components/Categories'
import Products from '../components/Products'
import BNPLSection from '../components/BNPLSection'
import Testimonials from '../components/Testimonials'
import Footer from '../components/Footer'

function LandingPage() {
  return (
    <div style={{ direction: 'rtl' }}>
      <Header />
      <Hero />
      <Features />
      <Categories />
      <Products />
      <BNPLSection />
      <Testimonials />
      <Footer />
    </div>
  )
}

export default LandingPage
