import { useState } from 'react'
import { motion } from 'framer-motion'
import { ArrowRight, CheckCircle } from 'lucide-react'

export default function Newsletter() {
  const [email, setEmail] = useState('')
  const [submitted, setSubmitted] = useState(false)
  const [focused, setFocused] = useState(false)

  const handleSubmit = (e) => {
    e.preventDefault()
    if (email) {
      setSubmitted(true)
    }
  }

  return (
    <section className="py-24 relative overflow-hidden bg-brown">
      {/* Background texture */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-0 left-1/4 w-96 h-96 rounded-full bg-blush blur-3xl" />
        <div className="absolute bottom-0 right-1/4 w-80 h-80 rounded-full bg-beige blur-3xl" />
      </div>

      <div className="relative z-10 max-w-2xl mx-auto px-4 sm:px-6 text-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
        >
          <span className="text-blush/70 text-xs tracking-[0.3em] uppercase font-sans">Stay Connected</span>
          <h2 className="font-serif text-4xl lg:text-5xl mt-3 mb-4 text-white leading-tight">
            Join the FitVerse
            <br />
            <em className="not-italic text-blush">Community</em>
          </h2>
          <p className="text-white/60 font-sans font-light mb-10 leading-relaxed">
            Be the first to discover new arrivals, exclusive offers, and style inspiration. 
            No spam — just beautiful fashion delivered to your inbox.
          </p>

          {submitted ? (
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              className="flex flex-col items-center gap-3"
            >
              <CheckCircle size={40} className="text-blush" />
              <p className="text-white font-serif text-xl">You're on the list!</p>
              <p className="text-white/60 font-sans text-sm">Welcome to the FitVerse family 🌸</p>
            </motion.div>
          ) : (
            <form onSubmit={handleSubmit} className="relative">
              <motion.div
                animate={{
                  boxShadow: focused
                    ? '0 0 0 3px rgba(244, 194, 194, 0.3)'
                    : '0 0 0 0px rgba(244, 194, 194, 0)',
                }}
                transition={{ duration: 0.2 }}
                className="flex bg-white/10 backdrop-blur-sm rounded-full overflow-hidden border border-white/20"
              >
                <input
                  type="email"
                  value={email}
                  onChange={e => setEmail(e.target.value)}
                  onFocus={() => setFocused(true)}
                  onBlur={() => setFocused(false)}
                  placeholder="Your email address..."
                  required
                  className="flex-1 bg-transparent text-white placeholder-white/40 px-6 py-4 text-sm font-sans outline-none"
                />
                <button
                  type="submit"
                  className="group flex items-center gap-2 bg-blush hover:bg-white text-gray-800 px-6 py-4 text-sm font-sans font-medium transition-all duration-300 rounded-full m-1"
                >
                  Subscribe
                  <ArrowRight size={14} className="transition-transform group-hover:translate-x-1" />
                </button>
              </motion.div>
              <p className="text-white/30 text-xs font-sans mt-4">
                By subscribing you agree to our Privacy Policy. Unsubscribe anytime.
              </p>
            </form>
          )}
        </motion.div>
      </div>
    </section>
  )
}
