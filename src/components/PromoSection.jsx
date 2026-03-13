import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'

const panels = [
  {
    title: 'Party Season',
    subtitle: 'Gowns & Occasion Wear',
    cta: 'Shop Party Wear',
    link: '/shop?category=5',
    image: 'https://images.unsplash.com/photo-1566174053879-31528523f8ae?w=800&q=80',
    overlay: 'from-black/60 to-black/10',
  },
  {
    title: 'Everyday Luxe',
    subtitle: 'Casual & Co-ord Sets',
    cta: 'Shop Casuals',
    link: '/shop?category=4',
    image: 'https://images.unsplash.com/photo-1509631179647-0177331693ae?w=800&q=80',
    overlay: 'from-black/55 to-transparent',
  },
]

export default function PromoSection() {
  return (
    <section className="py-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
        className="text-center mb-12"
      >
        <span className="text-brown text-xs tracking-[0.3em] uppercase font-sans">Curated for You</span>
        <h2 className="font-serif text-4xl lg:text-5xl mt-3 text-gray-900">Shop the Look</h2>
      </motion.div>

      <div className="grid md:grid-cols-2 gap-5">
        {panels.map((panel, i) => (
          <motion.div
            key={panel.title}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: i * 0.15 }}
          >
            <Link to={panel.link} className="group relative block overflow-hidden rounded-2xl aspect-[4/3]">
              {/* Background Image */}
              <div className="product-img-wrap absolute inset-0">
                <img
                  src={panel.image}
                  alt={panel.title}
                  className="w-full h-full object-cover"
                />
              </div>

              {/* Gradient overlay */}
              <div className={`absolute inset-0 bg-gradient-to-t ${panel.overlay}`} />

              {/* Content */}
              <div className="absolute bottom-0 left-0 p-8">
                <p className="text-white/70 font-sans text-sm tracking-wide mb-1">{panel.subtitle}</p>
                <h3 className="font-serif text-3xl text-white mb-4 leading-tight">{panel.title}</h3>
                <span className="inline-flex items-center gap-2 bg-white text-gray-900 hover:bg-blush px-5 py-2.5 rounded-full text-sm font-sans font-medium transition-all duration-300 group-hover:gap-3">
                  {panel.cta}
                  <span className="transition-transform duration-300 group-hover:translate-x-1">→</span>
                </span>
              </div>
            </Link>
          </motion.div>
        ))}
      </div>
    </section>
  )
}
