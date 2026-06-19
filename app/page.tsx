import Navbar from './components/Navbar'
import Hero from './components/Hero'
import QuickActionBar from './components/QuickActionBar'
import About from './components/About'
import Menu from './components/Menu'
import FeaturedDishes from './components/FeaturedDishes'
import Reviews from './components/Reviews'
import Gallery from './components/Gallery'
import Location from './components/Location'
import Footer from './components/Footer'
import WhatsAppFloat from './components/WhatsAppFloat'
import ScrollAnimator from './components/ScrollAnimator'

export default function Home() {
  return (
    <>
      <ScrollAnimator />
      <Navbar />
      <main className="pb-16 lg:pb-0">
        <Hero />
        <About />
        <FeaturedDishes />
        <Menu />
        <Gallery />
        <Reviews />
        <Location />
      </main>
      <Footer />
      <QuickActionBar />
      <WhatsAppFloat />
    </>
  )
}
