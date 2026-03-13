import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'

const stats = [
  { value: '2019', label: 'Founded' },
  { value: '50K+', label: 'Customers' },
  { value: '500+', label: 'Styles' },
  { value: '100%', label: 'Sustainable' },
]

export default function AboutSection() {
  return (
    <section className="py-24 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Images */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, ease: [0.25, 0.46, 0.45, 0.94] }}
            className="relative"
          >
            <div className="relative z-10 rounded-2xl overflow-hidden aspect-[4/5] max-w-sm mx-auto lg:mx-0">
              <img
                src="https://images.unsplash.com/photo-1487222477894-8943e31ef7b2?w=700&q=80"
                alt="FitVerse Story"
                className="w-full h-full object-cover"
              />
            </div>
            {/* Floating card */}
            <motion.div
              initial={{ opacity: 0, y: 20, scale: 0.9 }}
              whileInView={{ opacity: 1, y: 0, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.4, duration: 0.6 }}
              className="absolute bottom-8 -right-4 lg:right-8 bg-white rounded-2xl shadow-xl p-5 max-w-[200px] z-20"
            >
              <div className="w-10 h-10 bg-blush rounded-full flex items-center justify-center mb-3">
                <span className="text-xl">🌿</span>
              </div>
              <p className="font-serif text-lg text-gray-900 leading-tight">Sustainably Crafted</p>
              <p className="text-xs text-gray-500 font-sans mt-1">Every piece is ethically made</p>
            </motion.div>

            {/* Background accent */}
            <div className="absolute -top-8 -left-8 w-64 h-64 bg-beige rounded-full -z-10 blur-3xl opacity-60" />
          </motion.div>

          {/* Text */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, ease: [0.25, 0.46, 0.45, 0.94] }}
          >
            <span className="text-brown text-xs tracking-[0.3em] uppercase font-sans">Our Story</span>
            <h2 className="font-serif text-4xl lg:text-5xl mt-3 mb-6 text-gray-900 leading-tight">
              Designed for the
              <br />
              <em className="text-brown not-italic">Modern Woman</em>
            </h2>

            <div className="space-y-4 text-gray-600 font-sans font-light leading-relaxed">
              <motion.p
                initial={{ opacity: 0, y: 15 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.2, duration: 0.5 }}
              >
                FitVerse was born from a simple belief — that every woman deserves to feel extraordinary in what she wears. We blend contemporary design with timeless elegance to create pieces that move with you.
              </motion.p>
              <motion.p
                initial={{ opacity: 0, y: 15 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.35, duration: 0.5 }}
              >
                From our studio in Mumbai, our team of passionate designers curates each collection with meticulous attention to fabric, fit, and finish. We source sustainably and craft responsibly.
              </motion.p>
              <motion.p
                initial={{ opacity: 0, y: 15 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.5, duration: 0.5 }}
              >
                Every FitVerse piece tells a story of craftsmanship, confidence, and the joy of dressing well.
              </motion.p>
            </div>

            {/* Stats */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.6, duration: 0.5 }}
              className="grid grid-cols-4 gap-4 mt-10 pt-10 border-t border-beige"
            >
              {stats.map(stat => (
                <div key={stat.label}>
                  <div className="font-serif text-2xl text-brown">{stat.value}</div>
                  <div className="text-xs text-gray-500 font-sans mt-1">{stat.label}</div>
                </div>
              ))}
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.7, duration: 0.5 }}
              className="mt-8"
            >
              <Link
                to="/about"
                className="inline-flex items-center gap-2 border border-brown text-brown hover:bg-brown hover:text-white px-7 py-3 rounded-full font-sans text-sm font-medium transition-all duration-300"
              >
                Read Our Story →
              </Link>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
