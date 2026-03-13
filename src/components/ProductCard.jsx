import { useState } from 'react'
import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { Heart, ShoppingBag, Star } from 'lucide-react'
import { useCart } from '../lib/cartStore'

export default function ProductCard({ product }) {
  const [wishlisted, setWishlisted] = useState(false)
  const [addedToCart, setAddedToCart] = useState(false)
  const { dispatch } = useCart()

  const handleAddToCart = (e) => {
    e.preventDefault()
    dispatch({ type: 'ADD_ITEM', product, size: product.sizes?.[1] || 'M', quantity: 1 })
    setAddedToCart(true)
    setTimeout(() => setAddedToCart(false), 1500)
  }

  const handleWishlist = (e) => {
    e.preventDefault()
    setWishlisted(!wishlisted)
  }

  return (
    <Link to={`/product/${product.id}`} className="group block">
      <div className="relative overflow-hidden rounded-xl bg-beige aspect-[3/4]">
        {/* Image */}
        <div className="product-img-wrap absolute inset-0">
          <img
            src={product.image_url}
            alt={product.name}
            className="w-full h-full object-cover"
          />
        </div>

        {/* Badges */}
        <div className="absolute top-3 left-3 flex flex-col gap-2 z-10">
          {product.is_new && (
            <span className="bg-brown text-white text-xs px-2.5 py-1 rounded-full font-sans tracking-wide">
              New
            </span>
          )}
          {product.is_trending && (
            <span className="bg-blush text-gray-800 text-xs px-2.5 py-1 rounded-full font-sans tracking-wide">
              Trending
            </span>
          )}
        </div>

        {/* Wishlist */}
        <button
          onClick={handleWishlist}
          className="absolute top-3 right-3 z-10 w-8 h-8 bg-white rounded-full flex items-center justify-center shadow-sm transition-transform hover:scale-110"
        >
          <Heart
            size={14}
            className={`transition-colors ${wishlisted ? 'fill-rose-500 stroke-rose-500' : 'stroke-gray-500'}`}
          />
        </button>

        {/* Add to Cart - slides up on hover */}
        <motion.button
          onClick={handleAddToCart}
          initial={{ y: '100%', opacity: 0 }}
          whileHover={{ opacity: 1 }}
          className="absolute bottom-0 left-0 right-0 z-10"
        >
          <div className="translate-y-full group-hover:translate-y-0 transition-transform duration-300 bg-brown hover:bg-brown-dark text-white py-3 flex items-center justify-center gap-2 text-sm font-sans font-medium">
            {addedToCart ? (
              <span>Added! ✓</span>
            ) : (
              <>
                <ShoppingBag size={14} />
                Add to Cart
              </>
            )}
          </div>
        </motion.button>
      </div>

      {/* Product Info */}
      <div className="mt-3 px-1">
        <h3 className="font-sans font-medium text-gray-900 text-sm leading-tight group-hover:text-brown transition-colors">
          {product.name}
        </h3>
        <div className="flex items-center justify-between mt-1.5">
          <span className="font-serif text-lg text-gray-900">
            ₹{product.price.toLocaleString()}
          </span>
          <div className="flex items-center gap-1">
            <Star size={12} className="fill-brown stroke-brown" />
            <span className="text-xs text-gray-500 font-sans">{product.rating}</span>
          </div>
        </div>
      </div>
    </Link>
  )
}
