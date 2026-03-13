import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import ProductCard from './ProductCard'
import { mockProducts } from '../lib/mockData'

export default function FeaturedProducts() {
  const featured = mockProducts.slice(0, 4)

  return (
    <section className="py-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
        className="flex flex-col sm:flex-row sm:items-end justify-between mb-12 gap-4"
      >
        <div>
          <span className="text-brown text-xs tracking-[0.3em] uppercase font-sans">Handpicked for You</span>
          <h2 className="font-serif text-4xl lg:text-5xl mt-3 text-gray-900">Featured Pieces</h2>
        </div>
        <Link
          to="/shop"
          className="text-sm font-sans text-brown hover:text-brown-dark transition-colors underline underline-offset-4 whitespace-nowrap"
        >
          View All Products →
        </Link>
      </motion.div>

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-5">
        {featured.map((product, i) => (
          <motion.div
            key={product.id}
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: i * 0.1 }}
          >
            <ProductCard product={product} />
          </motion.div>
        ))}
      </div>
    </section>
  )
}
