import Header from '@/components/Header'
import Hero from '@/components/Hero'
import ProductGrid from '@/components/ProductGrid'
import Testimonials from '@/components/Testimonials'
import CartDrawer from '@/components/CartDrawer'
import Footer from '@/components/Footer'

export default function Home() {
  return (
    <>
      <Header />
      <CartDrawer />
      <main>
        {/* Hero pleine largeur */}
        <Hero />

        {/* Wrapper centré avec marges latérales pour toutes les sections */}
        <div style={{ maxWidth: '1200px', margin: '0 auto', padding: '0 2.5rem' }}>
          <ProductGrid />
        </div>

        {/* Témoignages (fond distinct, pleine largeur de section, contenu centré en interne) */}
        <Testimonials />
      </main>
      <Footer />
    </>
  )
}
