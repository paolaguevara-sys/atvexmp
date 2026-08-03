import Header from './components/Header'
import Hero from './components/Hero'
import Benefits from './components/Benefits'
import Products from './components/Products'
import Testimonials from './components/Testimonials'
import Footer from './components/Footer'

function App() {
  return (
    <div className="overflow-hidden bg-[#fffaf2] text-stone-800">
      <Header />
      <main>
        <Hero />
        <Benefits />
        <Products />
        <Testimonials />
      </main>
      <Footer />
    </div>
  )
}

export default App
