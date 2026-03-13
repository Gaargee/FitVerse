import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { motion } from 'framer-motion'
import { CheckCircle, CreditCard, Lock } from 'lucide-react'
import { useCart } from '../lib/cartStore'

const steps = ['Delivery', 'Payment', 'Confirmation']

export default function Checkout() {
  const { items, total, dispatch } = useCart()
  const navigate = useNavigate()
  const [step, setStep] = useState(0)
  const [form, setForm] = useState({
    name: '', email: '', phone: '',
    address: '', city: '', state: '', postalCode: '', country: 'India',
    cardNumber: '', cardName: '', expiry: '', cvv: '',
  })
  const [loading, setLoading] = useState(false)

  const handleChange = (e) => setForm(f => ({ ...f, [e.target.name]: e.target.value }))

  const handleDeliveryNext = (e) => {
    e.preventDefault()
    setStep(1)
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  const handlePayment = async (e) => {
    e.preventDefault()
    setLoading(true)
    // Simulate payment processing
    await new Promise(r => setTimeout(r, 2000))
    setLoading(false)
    dispatch({ type: 'CLEAR_CART' })
    setStep(2)
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  const shipping = total >= 999 ? 0 : 99
  const tax = Math.round(total * 0.05)
  const orderTotal = total + shipping + tax

  if (items.length === 0 && step !== 2) {
    return (
      <div className="pt-32 text-center min-h-screen">
        <p className="font-serif text-2xl text-gray-400 mb-4">Your cart is empty</p>
        <Link to="/shop" className="text-brown font-sans text-sm hover:underline">← Go Shopping</Link>
      </div>
    )
  }

  return (
    <div className="pt-20 min-h-screen bg-cream">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Progress Steps */}
        <div className="flex items-center justify-center gap-4 mb-12">
          {steps.map((s, i) => (
            <div key={s} className="flex items-center gap-4">
              <div className="flex items-center gap-2">
                <div className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-sans font-medium transition-all ${
                  i < step ? 'bg-brown text-white' :
                  i === step ? 'bg-brown text-white ring-4 ring-brown/20' :
                  'bg-gray-200 text-gray-500'
                }`}>
                  {i < step ? '✓' : i + 1}
                </div>
                <span className={`font-sans text-sm hidden sm:block ${i <= step ? 'text-brown font-medium' : 'text-gray-400'}`}>
                  {s}
                </span>
              </div>
              {i < steps.length - 1 && (
                <div className={`w-12 h-px ${i < step ? 'bg-brown' : 'bg-gray-200'}`} />
              )}
            </div>
          ))}
        </div>

        {step === 2 ? (
          // Confirmation
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="text-center py-16 bg-white rounded-2xl border border-beige/50 shadow-sm"
          >
            <motion.div
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ type: 'spring', delay: 0.2 }}
            >
              <CheckCircle size={64} className="text-green-500 mx-auto mb-6" />
            </motion.div>
            <h2 className="font-serif text-3xl text-gray-900 mb-3">Order Confirmed!</h2>
            <p className="text-gray-500 font-sans mb-2">Thank you for shopping with FitVerse 🌸</p>
            <p className="text-gray-400 font-sans text-sm mb-8">
              Your order #FV{Math.floor(Math.random() * 90000) + 10000} has been placed successfully.
              <br />A confirmation email has been sent to {form.email || 'your email'}.
            </p>
            <div className="flex gap-4 justify-center">
              <Link to="/shop" className="bg-brown hover:bg-brown-dark text-white px-8 py-3 rounded-full font-sans text-sm font-medium transition-colors">
                Continue Shopping
              </Link>
              <Link to="/profile" className="border border-brown text-brown hover:bg-brown hover:text-white px-8 py-3 rounded-full font-sans text-sm font-medium transition-colors">
                View Orders
              </Link>
            </div>
          </motion.div>
        ) : (
          <div className="grid lg:grid-cols-3 gap-8">
            {/* Form */}
            <div className="lg:col-span-2">
              <motion.div
                key={step}
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.4 }}
                className="bg-white rounded-2xl p-6 lg:p-8 shadow-sm border border-beige/30"
              >
                {step === 0 && (
                  <form onSubmit={handleDeliveryNext}>
                    <h2 className="font-serif text-2xl text-gray-900 mb-6">Delivery Details</h2>
                    <div className="grid grid-cols-2 gap-4">
                      {[
                        { label: 'Full Name', name: 'name', placeholder: 'Priya Sharma', colSpan: 2, required: true },
                        { label: 'Email Address', name: 'email', placeholder: 'priya@example.com', type: 'email', required: true },
                        { label: 'Phone Number', name: 'phone', placeholder: '+91 98765 43210', type: 'tel', required: true },
                        { label: 'Street Address', name: 'address', placeholder: '123, Rose Garden, Andheri West', colSpan: 2, required: true },
                        { label: 'City', name: 'city', placeholder: 'Mumbai', required: true },
                        { label: 'State', name: 'state', placeholder: 'Maharashtra', required: true },
                        { label: 'Postal Code', name: 'postalCode', placeholder: '400058', required: true },
                        { label: 'Country', name: 'country', placeholder: 'India' },
                      ].map(field => (
                        <div key={field.name} className={field.colSpan === 2 ? 'col-span-2' : ''}>
                          <label className="block font-sans text-xs font-medium text-gray-600 mb-1.5">
                            {field.label} {field.required && <span className="text-brown">*</span>}
                          </label>
                          <input
                            name={field.name}
                            type={field.type || 'text'}
                            value={form[field.name]}
                            onChange={handleChange}
                            placeholder={field.placeholder}
                            required={field.required}
                            className="w-full border border-gray-200 rounded-xl px-4 py-3 text-sm font-sans focus:outline-none focus:border-brown transition-colors"
                          />
                        </div>
                      ))}
                    </div>
                    <button
                      type="submit"
                      className="mt-6 w-full bg-brown hover:bg-brown-dark text-white py-4 rounded-full font-sans font-medium text-sm transition-colors"
                    >
                      Continue to Payment →
                    </button>
                  </form>
                )}

                {step === 1 && (
                  <form onSubmit={handlePayment}>
                    <h2 className="font-serif text-2xl text-gray-900 mb-2">Payment Details</h2>
                    <div className="flex items-center gap-2 mb-6">
                      <Lock size={13} className="text-green-500" />
                      <span className="text-xs text-gray-400 font-sans">Secured with 256-bit SSL encryption</span>
                    </div>

                    <div className="bg-beige/40 rounded-xl p-4 mb-6 flex gap-4">
                      {['💳 Card', '📱 UPI', '🏦 Net Banking'].map(m => (
                        <button
                          key={m}
                          type="button"
                          className={`flex-1 py-2 rounded-lg text-xs font-sans transition-all ${
                            m === '💳 Card' ? 'bg-brown text-white font-medium shadow-sm' : 'text-gray-500 hover:bg-white'
                          }`}
                        >
                          {m}
                        </button>
                      ))}
                    </div>

                    <div className="space-y-4">
                      <div>
                        <label className="block font-sans text-xs font-medium text-gray-600 mb-1.5">Card Number</label>
                        <input
                          name="cardNumber"
                          value={form.cardNumber}
                          onChange={handleChange}
                          placeholder="4242 4242 4242 4242"
                          required
                          maxLength={19}
                          className="w-full border border-gray-200 rounded-xl px-4 py-3 text-sm font-sans focus:outline-none focus:border-brown transition-colors"
                        />
                      </div>
                      <div>
                        <label className="block font-sans text-xs font-medium text-gray-600 mb-1.5">Cardholder Name</label>
                        <input
                          name="cardName"
                          value={form.cardName}
                          onChange={handleChange}
                          placeholder="Priya Sharma"
                          required
                          className="w-full border border-gray-200 rounded-xl px-4 py-3 text-sm font-sans focus:outline-none focus:border-brown transition-colors"
                        />
                      </div>
                      <div className="grid grid-cols-2 gap-4">
                        <div>
                          <label className="block font-sans text-xs font-medium text-gray-600 mb-1.5">Expiry Date</label>
                          <input
                            name="expiry"
                            value={form.expiry}
                            onChange={handleChange}
                            placeholder="MM / YY"
                            required
                            className="w-full border border-gray-200 rounded-xl px-4 py-3 text-sm font-sans focus:outline-none focus:border-brown transition-colors"
                          />
                        </div>
                        <div>
                          <label className="block font-sans text-xs font-medium text-gray-600 mb-1.5">CVV</label>
                          <input
                            name="cvv"
                            value={form.cvv}
                            onChange={handleChange}
                            placeholder="•••"
                            required
                            maxLength={4}
                            type="password"
                            className="w-full border border-gray-200 rounded-xl px-4 py-3 text-sm font-sans focus:outline-none focus:border-brown transition-colors"
                          />
                        </div>
                      </div>
                    </div>

                    <div className="flex gap-3 mt-6">
                      <button
                        type="button"
                        onClick={() => setStep(0)}
                        className="flex-1 border border-gray-200 text-gray-700 hover:border-brown hover:text-brown py-4 rounded-full font-sans font-medium text-sm transition-colors"
                      >
                        ← Back
                      </button>
                      <button
                        type="submit"
                        disabled={loading}
                        className="flex-1 flex items-center justify-center gap-2 bg-brown hover:bg-brown-dark disabled:opacity-60 text-white py-4 rounded-full font-sans font-medium text-sm transition-colors"
                      >
                        {loading ? (
                          <span className="flex items-center gap-2">
                            <svg className="animate-spin w-4 h-4" viewBox="0 0 24 24" fill="none">
                              <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"/>
                              <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z"/>
                            </svg>
                            Processing...
                          </span>
                        ) : (
                          <>
                            <CreditCard size={15} />
                            Pay ₹{orderTotal.toLocaleString()}
                          </>
                        )}
                      </button>
                    </div>
                  </form>
                )}
              </motion.div>
            </div>

            {/* Order Summary Sidebar */}
            <div className="sticky top-24 self-start">
              <div className="bg-white rounded-2xl p-5 shadow-sm border border-beige/30">
                <h3 className="font-sans font-semibold text-gray-900 mb-4 text-sm">Order Summary</h3>
                <div className="space-y-3 mb-4">
                  {items.map(item => (
                    <div key={`${item.product.id}-${item.size}`} className="flex gap-3 items-center">
                      <div className="w-12 h-14 rounded-lg overflow-hidden bg-beige flex-shrink-0">
                        <img src={item.product.image_url} alt="" className="w-full h-full object-cover" />
                      </div>
                      <div className="flex-1 min-w-0">
                        <p className="text-xs font-sans font-medium text-gray-800 truncate">{item.product.name}</p>
                        <p className="text-xs text-gray-400">Size: {item.size} · Qty: {item.quantity}</p>
                      </div>
                      <span className="text-sm font-sans text-gray-900 flex-shrink-0">
                        ₹{(item.product.price * item.quantity).toLocaleString()}
                      </span>
                    </div>
                  ))}
                </div>
                <div className="border-t border-beige pt-4 space-y-2 text-xs font-sans text-gray-500">
                  <div className="flex justify-between"><span>Subtotal</span><span>₹{total.toLocaleString()}</span></div>
                  <div className="flex justify-between"><span>Shipping</span><span>{shipping === 0 ? 'Free' : `₹${shipping}`}</span></div>
                  <div className="flex justify-between"><span>Tax</span><span>₹{tax}</span></div>
                  <div className="flex justify-between font-semibold text-gray-900 text-sm pt-2 border-t border-beige">
                    <span className="font-sans">Total</span>
                    <span className="font-serif text-base">₹{orderTotal.toLocaleString()}</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}
