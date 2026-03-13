import { useEffect, useRef } from 'react'
import { Link } from 'react-router-dom'
import { motion, useScroll, useTransform } from 'framer-motion'
import { ArrowRight } from 'lucide-react'

export default function Hero() {
  const ref = useRef(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] })
  const y = useTransform(scrollYProgress, [0, 1], ['0%', '30%'])
  const opacity = useTransform(scrollYProgress, [0, 0.7], [1, 0])

  return (
    <section ref={ref} className="relative h-screen min-h-[600px] flex items-center overflow-hidden">
      {/* Parallax background */}
      <motion.div style={{ y }} className="absolute inset-0 z-0">
        <img
          src="https://images.unsplash.com/photo-1469334031218-e382a71b716b?w=1600&q=80"
          alt="FitVerse Hero"
          className="w-full h-full object-cover object-top"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-black/50 via-black/30 to-transparent" />
      </motion.div>

      {/* Content */}
      <motion.div
        style={{ opacity }}
        className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full"
      >
        <div className="max-w-2xl">
          <motion.span
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2, duration: 0.6 }}
            className="inline-block text-blush text-sm font-sans tracking-[0.25em] uppercase mb-6"
          >
            New Collection 2024
          </motion.span>

          <motion.h1
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4, duration: 0.8, ease: [0.25, 0.46, 0.45, 0.94] }}
            className="text-white text-5xl sm:text-6xl lg:text-7xl font-serif leading-tight mb-6"
          >
            Step Into Your
            <br />
            <em className="text-blush not-italic">Perfect Fit</em>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6, duration: 0.6 }}
            className="text-white/80 text-lg font-sans font-light mb-10 leading-relaxed"
          >
            Explore Trendy Women's Wear Only at FitVerse
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.8, duration: 0.6 }}
            className="flex flex-wrap gap-4"
          >
            <Link
              to="/shop"
              className="group flex items-center gap-2 bg-brown hover:bg-brown-dark text-white px-8 py-4 font-sans font-medium text-sm tracking-wide transition-all duration-300 rounded-full"
            >
              Shop Now
              <ArrowRight size={16} className="transition-transform group-hover:translate-x-1" />
            </Link>
            <Link
              to="/shop?filter=new"
              className="flex items-center gap-2 border border-white text-white hover:bg-white hover:text-gray-900 px-8 py-4 font-sans font-medium text-sm tracking-wide transition-all duration-300 rounded-full"
            >
              New Collection
            </Link>
          </motion.div>
        </div>
      </motion.div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10 flex flex-col items-center gap-2"
      >
        <span className="text-white/50 text-xs tracking-widest uppercase font-sans">Scroll</span>
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ repeat: Infinity, duration: 1.5 }}
          className="w-px h-8 bg-white/30"
        />
      </motion.div>

      {/* Bottom stats bar */}
      <div className="absolute bottom-0 left-0 right-0 bg-white/10 backdrop-blur-sm z-10 hidden lg:block">
        <div className="max-w-7xl mx-auto px-8 py-4 flex items-center justify-between">
          {[
            { label: 'Products', value: '500+' },
            { label: 'Happy Customers', value: '50K+' },
            { label: 'New Arrivals', value: 'Weekly' },
            { label: 'Free Shipping', value: 'Over ₹999' },
          ].map((stat, i) => (
            <div key={i} className="text-center">
              <div className="text-white font-serif text-xl">{stat.value}</div>
              <div className="text-white/60 text-xs font-sans tracking-wide">{stat.label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
