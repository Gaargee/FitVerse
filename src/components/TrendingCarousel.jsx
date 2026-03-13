import { useEffect, useRef } from 'react'
import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { mockProducts } from '../lib/mockData'
import { Heart, Star } from 'lucide-react'

export default function TrendingCarousel() {
  const swiperRef = useRef(null)

  useEffect(() => {
    const initSwiper = async () => {
      const { Swiper } = await import('swiper')
      const { Navigation, Pagination, Autoplay } = await import('swiper/modules')

      if (swiperRef.current && !swiperRef.current.swiper) {
        new Swiper(swiperRef.current, {
          modules: [Navigation, Pagination, Autoplay],
          slidesPerView: 1.2,
          spaceBetween: 16,
          centeredSlides: false,
          autoplay: { delay: 3500, disableOnInteraction: false },
          pagination: { el: '.swiper-pagination', clickable: true },
          navigation: {
            nextEl: '.swiper-btn-next',
            prevEl: '.swiper-btn-prev',
          },
          breakpoints: {
            640: { slidesPerView: 2.2, spaceBetween: 20 },
            1024: { slidesPerView: 3.5, spaceBetween: 24 },
            1280: { slidesPerView: 4, spaceBetween: 24 },
          },
        })
      }
    }
    initSwiper()
  }, [])

  const trending = mockProducts.filter(p => p.is_trending)

  return (
    <section className="py-20 bg-cream overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="flex items-end justify-between mb-12"
        >
          <div>
            <span className="text-brown text-xs tracking-[0.3em] uppercase font-sans">What's Hot</span>
            <h2 className="font-serif text-4xl lg:text-5xl mt-3 text-gray-900">Trending Now</h2>
          </div>
          <div className="hidden sm:flex items-center gap-3">
            <button className="swiper-btn-prev w-10 h-10 rounded-full border border-brown/30 flex items-center justify-center text-brown hover:bg-brown hover:text-white transition-all duration-200">
              ←
            </button>
            <button className="swiper-btn-next w-10 h-10 rounded-full border border-brown/30 flex items-center justify-center text-brown hover:bg-brown hover:text-white transition-all duration-200">
              →
            </button>
          </div>
        </motion.div>
      </div>

      <div className="pl-4 sm:pl-6 lg:pl-8 max-w-[calc(100vw)] overflow-hidden">
        <div ref={swiperRef} className="swiper">
          <div className="swiper-wrapper">
            {trending.map((product) => (
              <div key={product.id} className="swiper-slide">
                <Link to={`/product/${product.id}`} className="group block">
                  <div className="relative overflow-hidden rounded-2xl bg-beige aspect-[3/4]">
                    <div className="product-img-wrap absolute inset-0">
                      <img
                        src={product.image_url}
                        alt={product.name}
                        className="w-full h-full object-cover"
                      />
                    </div>
                    <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                    <div className="absolute top-3 right-3 z-10">
                      <button
                        onClick={e => e.preventDefault()}
                        className="w-8 h-8 bg-white/90 backdrop-blur-sm rounded-full flex items-center justify-center shadow"
                      >
                        <Heart size={13} className="stroke-gray-500" />
                      </button>
                    </div>
                    <div className="absolute bottom-0 left-0 right-0 p-4 translate-y-full group-hover:translate-y-0 transition-transform duration-300">
                      <div className="bg-white/90 backdrop-blur-sm rounded-xl p-3">
                        <p className="font-sans font-medium text-gray-900 text-sm">{product.name}</p>
                        <div className="flex items-center justify-between mt-1">
                          <span className="font-serif text-brown">₹{product.price.toLocaleString()}</span>
                          <div className="flex items-center gap-1">
                            <Star size={11} className="fill-brown stroke-brown" />
                            <span className="text-xs text-gray-500">{product.rating}</span>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                  <div className="mt-3 px-1">
                    <h3 className="font-sans text-sm font-medium text-gray-900 group-hover:text-brown transition-colors">
                      {product.name}
                    </h3>
                    <p className="font-serif text-base mt-1 text-gray-700">₹{product.price.toLocaleString()}</p>
                  </div>
                </Link>
              </div>
            ))}
          </div>
          <div className="swiper-pagination mt-6" />
        </div>
      </div>
    </section>
  )
}
