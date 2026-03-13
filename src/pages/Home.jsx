import Hero from '../components/Hero'
import CategoryGrid from '../components/CategoryGrid'
import FeaturedProducts from '../components/FeaturedProducts'
import PromoSection from '../components/PromoSection'
import TrendingCarousel from '../components/TrendingCarousel'
import AboutSection from '../components/AboutSection'
import Testimonials from '../components/Testimonials'
import Newsletter from '../components/Newsletter'

export default function Home() {
  return (
    <>
      <Hero />
      <CategoryGrid />
      <FeaturedProducts />
      <PromoSection />
      <TrendingCarousel />
      <AboutSection />
      <Testimonials />
      <Newsletter />
    </>
  )
}
