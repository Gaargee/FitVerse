import { useState } from 'react'
import { useParams, Link } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import { Heart, ShoppingBag, Star, ChevronLeft, Minus, Plus, Truck, RefreshCw, Shield } from 'lucide-react'
import { mockProducts } from '../lib/mockData'
import { useCart } from '../lib/cartStore'
import ProductCard from '../components/ProductCard'

export default function ProductPage() {
  const { id } = useParams()
  const product = mockProducts.find(p => String(p.id) === id)
  const { dispatch } = useCart()

  const [selectedImage, setSelectedImage] = useState(0)
  const [selectedSize, setSelectedSize] = useState('')
  const [quantity, setQuantity] = useState(1)
  const [wishlisted, setWishlisted] = useState(false)
  const [added, setAdded] = useState(false)
  const [sizeError, setSizeError] = useState(false)

  if (!product) return (
    <div className="pt-32 text-center min-h-screen">
      <p className="font-serif text-2xl text-gray-400">Product not found</p>
      <Link to="/shop" className="text-brown text-sm font-sans mt-4 block hover:underline">← Back to Shop</Link>
    </div>
  )

  const related = mockProducts.filter(p => p.category_id === product.category_id && p.id !== product.id).slice(0, 4)
  const images = product.images || [product.image_url]

  const handleAddToCart = () => {
    if (!selectedSize) { setSizeError(true); return }
    setSizeError(false)
    dispatch({ type: 'ADD_ITEM', product, size: selectedSize, quantity })
    setAdded(true)
    setTimeout(() => setAdded(false), 2000)
  }

  return (
    <div className="pt-20 min-h-screen bg-cream">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        {/* Breadcrumb */}
        <nav className="flex items-center gap-2 text-xs text-gray-400 font-sans mb-8">
          <Link to="/" className="hover:text-brown transition-colors">Home</Link>
          <span>/</span>
          <Link to="/shop" className="hover:text-brown transition-colors">Shop</Link>
          <span>/</span>
          <span className="text-gray-700">{product.name}</span>
        </nav>

        <div className="grid lg:grid-cols-2 gap-12 mb-20">
          {/* Images */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
          >
            <div className="relative rounded-2xl overflow-hidden bg-beige aspect-[4/5] mb-4">
              <AnimatePresence mode="wait">
                <motion.img
                  key={selectedImage}
                  src={images[selectedImage]}
                  alt={product.name}
                  initial={{ opacity: 0, scale: 1.05 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.4 }}
                  className="w-full h-full object-cover"
                />
              </AnimatePresence>
            </div>
            {images.length > 1 && (
              <div className="flex gap-3">
                {images.map((img, i) => (
                  <button
                    key={i}
                    onClick={() => setSelectedImage(i)}
                    className={`relative w-20 aspect-square rounded-xl overflow-hidden flex-shrink-0 border-2 transition-all ${
                      selectedImage === i ? 'border-brown' : 'border-transparent'
                    }`}
                  >
                    <img src={img} alt="" className="w-full h-full object-cover" />
                  </button>
                ))}
              </div>
            )}
          </motion.div>

          {/* Product Info */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            className="flex flex-col gap-5"
          >
            <div>
              {product.is_new && (
                <span className="inline-block bg-brown text-white text-xs px-3 py-1 rounded-full font-sans mb-3">
                  New Arrival
                </span>
              )}
              <h1 className="font-serif text-3xl lg:text-4xl text-gray-900 leading-tight mb-2">{product.name}</h1>
              <div className="flex items-center gap-3">
                <div className="flex items-center gap-1">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} size={14} className={i < Math.round(product.rating) ? 'fill-brown stroke-brown' : 'fill-gray-200 stroke-gray-200'} />
                  ))}
                </div>
                <span className="text-sm text-gray-500 font-sans">{product.rating} · 24 reviews</span>
              </div>
            </div>

            <div className="text-3xl font-serif text-gray-900">₹{product.price.toLocaleString()}</div>

            <p className="text-gray-600 font-sans font-light leading-relaxed text-sm">{product.description}</p>

            {/* Size Selector */}
            <div>
              <div className="flex items-center justify-between mb-3">
                <label className="font-sans font-medium text-sm text-gray-800">
                  Size {selectedSize && <span className="text-brown">— {selectedSize}</span>}
                </label>
                <button className="text-xs text-brown font-sans underline underline-offset-2">Size Guide</button>
              </div>
              <div className="flex flex-wrap gap-2">
                {product.sizes?.map(size => (
                  <button
                    key={size}
                    onClick={() => { setSelectedSize(size); setSizeError(false) }}
                    className={`w-12 h-12 rounded-xl border text-sm font-sans font-medium transition-all duration-200 ${
                      selectedSize === size
                        ? 'bg-brown border-brown text-white shadow-md'
                        : 'border-gray-200 text-gray-700 hover:border-brown hover:text-brown'
                    }`}
                  >
                    {size}
                  </button>
                ))}
              </div>
              {sizeError && (
                <motion.p
                  initial={{ opacity: 0, y: -5 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="text-red-500 text-xs font-sans mt-2"
                >
                  Please select a size
                </motion.p>
              )}
            </div>

            {/* Quantity */}
            <div className="flex items-center gap-4">
              <span className="font-sans font-medium text-sm text-gray-800">Quantity</span>
              <div className="flex items-center gap-0 border border-gray-200 rounded-full overflow-hidden">
                <button
                  onClick={() => setQuantity(q => Math.max(1, q - 1))}
                  className="w-10 h-10 flex items-center justify-center text-gray-500 hover:text-brown transition-colors"
                >
                  <Minus size={14} />
                </button>
                <span className="w-10 text-center font-sans font-medium text-sm">{quantity}</span>
                <button
                  onClick={() => setQuantity(q => q + 1)}
                  className="w-10 h-10 flex items-center justify-center text-gray-500 hover:text-brown transition-colors"
                >
                  <Plus size={14} />
                </button>
              </div>
            </div>

            {/* CTA Buttons */}
            <div className="flex gap-3">
              <motion.button
                onClick={handleAddToCart}
                whileTap={{ scale: 0.97 }}
                className="flex-1 flex items-center justify-center gap-2 bg-brown hover:bg-brown-dark text-white py-4 rounded-full font-sans font-medium text-sm transition-all duration-200"
              >
                {added ? (
                  <span>Added to Cart ✓</span>
                ) : (
                  <>
                    <ShoppingBag size={16} />
                    Add to Cart
                  </>
                )}
              </motion.button>
              <motion.button
                whileTap={{ scale: 0.95 }}
                onClick={() => setWishlisted(!wishlisted)}
                className={`w-14 h-14 rounded-full border flex items-center justify-center transition-all duration-200 ${
                  wishlisted ? 'bg-rose-50 border-rose-300' : 'border-gray-200 hover:border-brown'
                }`}
              >
                <Heart size={18} className={wishlisted ? 'fill-rose-500 stroke-rose-500' : 'stroke-gray-500'} />
              </motion.button>
            </div>

            {/* Trust badges */}
            <div className="border-t border-beige pt-5 grid grid-cols-3 gap-4">
              {[
                { icon: <Truck size={16} />, text: 'Free shipping over ₹999' },
                { icon: <RefreshCw size={16} />, text: 'Easy 30-day returns' },
                { icon: <Shield size={16} />, text: '100% authentic' },
              ].map((badge, i) => (
                <div key={i} className="flex flex-col items-center text-center gap-1.5">
                  <div className="text-brown">{badge.icon}</div>
                  <span className="text-xs text-gray-500 font-sans leading-tight">{badge.text}</span>
                </div>
              ))}
            </div>
          </motion.div>
        </div>

        {/* Related Products */}
        {related.length > 0 && (
          <div>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="mb-8"
            >
              <span className="text-brown text-xs tracking-[0.3em] uppercase font-sans">You May Also Like</span>
              <h2 className="font-serif text-3xl mt-2 text-gray-900">Related Products</h2>
            </motion.div>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-5">
              {related.map((p, i) => (
                <motion.div
                  key={p.id}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1 }}
                >
                  <ProductCard product={p} />
                </motion.div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  )
}
