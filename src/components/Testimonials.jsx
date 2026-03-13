import { useEffect, useRef } from 'react'
import { motion } from 'framer-motion'
import { Star, Quote } from 'lucide-react'
import { mockTestimonials } from '../lib/mockData'

export default function Testimonials() {
  const swiperRef = useRef(null)

  useEffect(() => {
    const initSwiper = async () => {
      const { Swiper } = await import('swiper')
      const { Autoplay, Pagination } = await import('swiper/modules')
      if (swiperRef.current && !swiperRef.current.swiper) {
        new Swiper(swiperRef.current, {
          modules: [Autoplay, Pagination],
          slidesPerView: 1,
          spaceBetween: 24,
          autoplay: { delay: 4000, disableOnInteraction: false },
          pagination: { el: '.testimonial-pagination', clickable: true },
          breakpoints: {
            768: { slidesPerView: 2 },
            1024: { slidesPerView: 3 },
          },
        })
      }
    }
    initSwiper()
  }, [])

  return (
    <section className="py-20 bg-gradient-to-br from-beige via-cream to-white overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-14"
        >
          <span className="text-brown text-xs tracking-[0.3em] uppercase font-sans">Reviews</span>
          <h2 className="font-serif text-4xl lg:text-5xl mt-3 text-gray-900">What Our Customers Say</h2>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
        >
          <div ref={swiperRef} className="swiper">
            <div className="swiper-wrapper pb-10">
              {mockTestimonials.map((t) => (
                <div key={t.id} className="swiper-slide">
                  <div className="bg-white rounded-2xl p-6 shadow-sm border border-beige/50 h-full flex flex-col gap-4">
                    <div className="text-blush">
                      <Quote size={28} className="fill-blush stroke-blush opacity-60" />
                    </div>
                    <p className="text-gray-700 font-sans font-light leading-relaxed text-sm flex-1">
                      "{t.text}"
                    </p>
                    <div>
                      <div className="flex gap-0.5 mb-3">
                        {[...Array(5)].map((_, i) => (
                          <Star
                            key={i}
                            size={13}
                            className={i < t.rating ? 'fill-brown stroke-brown' : 'stroke-gray-300 fill-gray-100'}
                          />
                        ))}
                      </div>
                      <div className="flex items-center gap-3">
                        <img
                          src={t.avatar}
                          alt={t.name}
                          className="w-10 h-10 rounded-full object-cover"
                        />
                        <div>
                          <p className="font-sans font-medium text-gray-900 text-sm">{t.name}</p>
                          <p className="text-xs text-gray-400 font-sans">{t.location}</p>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
            <div className="testimonial-pagination" />
          </div>
        </motion.div>
      </div>
    </section>
  )
}
