import { Link } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import { Trash2, Minus, Plus, ShoppingBag, ArrowRight } from 'lucide-react'
import { useCart } from '../lib/cartStore'

export default function Cart() {
  const { items, total, dispatch } = useCart()

  const updateQty = (productId, size, quantity) => {
    dispatch({ type: 'UPDATE_QUANTITY', productId, size, quantity })
  }

  const removeItem = (productId, size) => {
    dispatch({ type: 'REMOVE_ITEM', productId, size })
  }

  return (
    <div className="pt-20 min-h-screen bg-cream">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <motion.div initial={{ opacity: 0, y: 15 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }}>
          <span className="text-brown text-xs tracking-[0.3em] uppercase font-sans">My Bag</span>
          <h1 className="font-serif text-4xl mt-2 mb-10 text-gray-900">
            Shopping Cart{' '}
            {items.length > 0 && (
              <span className="text-gray-400 font-sans text-xl font-light">({items.length} items)</span>
            )}
          </h1>
        </motion.div>

        {items.length === 0 ? (
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="text-center py-20 bg-white rounded-2xl border border-beige/50"
          >
            <ShoppingBag size={48} className="text-gray-200 mx-auto mb-4" />
            <p className="font-serif text-2xl text-gray-400 mb-2">Your cart is empty</p>
            <p className="text-gray-400 font-sans text-sm mb-8">Looks like you haven't added anything yet</p>
            <Link
              to="/shop"
              className="inline-flex items-center gap-2 bg-brown hover:bg-brown-dark text-white px-8 py-3 rounded-full font-sans text-sm font-medium transition-colors"
            >
              Start Shopping <ArrowRight size={15} />
            </Link>
          </motion.div>
        ) : (
          <div className="grid lg:grid-cols-3 gap-8">
            {/* Cart Items */}
            <div className="lg:col-span-2 space-y-4">
              <AnimatePresence>
                {items.map(item => (
                  <motion.div
                    key={`${item.product.id}-${item.size}`}
                    layout
                    initial={{ opacity: 0, y: 15 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, x: -40, transition: { duration: 0.25 } }}
                    className="bg-white rounded-2xl p-5 flex gap-5 shadow-sm border border-beige/30"
                  >
                    <div className="w-24 h-28 rounded-xl overflow-hidden bg-beige flex-shrink-0">
                      <img
                        src={item.product.image_url}
                        alt={item.product.name}
                        className="w-full h-full object-cover"
                      />
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-start justify-between gap-2">
                        <div>
                          <h3 className="font-sans font-medium text-gray-900 text-sm leading-tight">
                            {item.product.name}
                          </h3>
                          <p className="text-xs text-gray-400 font-sans mt-1">Size: {item.size}</p>
                        </div>
                        <button
                          onClick={() => removeItem(item.product.id, item.size)}
                          className="text-gray-300 hover:text-red-400 transition-colors flex-shrink-0"
                        >
                          <Trash2 size={15} />
                        </button>
                      </div>

                      <div className="flex items-center justify-between mt-4">
                        <div className="flex items-center gap-0 border border-gray-200 rounded-full overflow-hidden">
                          <button
                            onClick={() => updateQty(item.product.id, item.size, item.quantity - 1)}
                            className="w-8 h-8 flex items-center justify-center text-gray-400 hover:text-brown transition-colors"
                          >
                            <Minus size={12} />
                          </button>
                          <span className="w-8 text-center font-sans text-sm font-medium">{item.quantity}</span>
                          <button
                            onClick={() => updateQty(item.product.id, item.size, item.quantity + 1)}
                            className="w-8 h-8 flex items-center justify-center text-gray-400 hover:text-brown transition-colors"
                          >
                            <Plus size={12} />
                          </button>
                        </div>
                        <span className="font-serif text-lg text-gray-900">
                          ₹{(item.product.price * item.quantity).toLocaleString()}
                        </span>
                      </div>
                    </div>
                  </motion.div>
                ))}
              </AnimatePresence>
            </div>

            {/* Order Summary */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="lg:sticky lg:top-24 self-start"
            >
              <div className="bg-white rounded-2xl p-6 shadow-sm border border-beige/30">
                <h2 className="font-serif text-xl text-gray-900 mb-6">Order Summary</h2>

                <div className="space-y-3 text-sm font-sans mb-6">
                  <div className="flex justify-between text-gray-600">
                    <span>Subtotal</span>
                    <span>₹{total.toLocaleString()}</span>
                  </div>
                  <div className="flex justify-between text-gray-600">
                    <span>Shipping</span>
                    <span className={total >= 999 ? 'text-green-600' : ''}>
                      {total >= 999 ? 'Free' : '₹99'}
                    </span>
                  </div>
                  <div className="flex justify-between text-gray-600">
                    <span>Tax (5%)</span>
                    <span>₹{Math.round(total * 0.05).toLocaleString()}</span>
                  </div>
                </div>

                <div className="border-t border-beige pt-4 flex justify-between items-center mb-6">
                  <span className="font-sans font-semibold text-gray-900">Total</span>
                  <span className="font-serif text-2xl text-gray-900">
                    ₹{(total + (total >= 999 ? 0 : 99) + Math.round(total * 0.05)).toLocaleString()}
                  </span>
                </div>

                {/* Coupon */}
                <div className="flex gap-2 mb-6">
                  <input
                    type="text"
                    placeholder="Coupon code"
                    className="flex-1 border border-gray-200 rounded-full px-4 py-2.5 text-sm font-sans focus:outline-none focus:border-brown"
                  />
                  <button className="bg-beige hover:bg-brown hover:text-white text-gray-700 px-4 py-2.5 rounded-full text-sm font-sans transition-colors">
                    Apply
                  </button>
                </div>

                <Link
                  to="/checkout"
                  className="w-full flex items-center justify-center gap-2 bg-brown hover:bg-brown-dark text-white py-4 rounded-full font-sans font-medium text-sm transition-colors duration-200"
                >
                  Proceed to Checkout <ArrowRight size={15} />
                </Link>

                <Link
                  to="/shop"
                  className="block text-center text-xs text-gray-400 hover:text-brown font-sans mt-4 transition-colors"
                >
                  ← Continue Shopping
                </Link>
              </div>
            </motion.div>
          </div>
        )}
      </div>
    </div>
  )
}
