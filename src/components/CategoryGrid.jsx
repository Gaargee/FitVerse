import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { mockCategories } from '../lib/mockData'

const containerVariants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.1 } },
}

const itemVariants = {
  hidden: { opacity: 0, y: 40 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: [0.25, 0.46, 0.45, 0.94] } },
}

export default function CategoryGrid() {
  return (
    <section className="py-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
        className="text-center mb-14"
      >
        <span className="text-brown text-xs tracking-[0.3em] uppercase font-sans">Collections</span>
        <h2 className="font-serif text-4xl lg:text-5xl mt-3 text-gray-900">Shop by Category</h2>
      </motion.div>

      <motion.div
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: '-50px' }}
        className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4"
      >
        {mockCategories.map((cat) => (
          <motion.div key={cat.id} variants={itemVariants}>
            <Link
              to={`/shop?category=${cat.id}`}
              className="group block relative overflow-hidden rounded-2xl aspect-[3/4] bg-beige"
            >
              <div className="product-img-wrap absolute inset-0">
                <img
                  src={cat.image_url}
                  alt={cat.name}
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/10 to-transparent" />
              <div className="absolute bottom-0 left-0 right-0 p-4">
                <h3 className="text-white font-serif text-lg leading-tight">{cat.name}</h3>
                <span className="text-white/70 text-xs font-sans tracking-wide mt-1 block group-hover:text-blush transition-colors">
                  Explore →
                </span>
              </div>
              {/* Hover overlay */}
              <div className="absolute inset-0 bg-brown/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
            </Link>
          </motion.div>
        ))}
      </motion.div>
    </section>
  )
}
