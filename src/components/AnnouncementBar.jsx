import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { X } from 'lucide-react'

const messages = [
  '🚚 Free shipping on orders over ₹999',
  '✨ New Collection just dropped — Shop Now',
  '🌿 100% Sustainably crafted fashion',
]

export default function AnnouncementBar() {
  const [visible, setVisible] = useState(true)
  const [msgIndex, setMsgIndex] = useState(0)

  // Auto-rotate messages
  useState(() => {
    const id = setInterval(() => {
      setMsgIndex(i => (i + 1) % messages.length)
    }, 4000)
    return () => clearInterval(id)
  })

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          initial={{ height: 0, opacity: 0 }}
          animate={{ height: 'auto', opacity: 1 }}
          exit={{ height: 0, opacity: 0 }}
          transition={{ duration: 0.3 }}
          className="bg-brown text-white overflow-hidden"
        >
          <div className="relative flex items-center justify-center px-8 py-2.5">
            <AnimatePresence mode="wait">
              <motion.p
                key={msgIndex}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.35 }}
                className="text-xs font-sans tracking-wide text-center"
              >
                {messages[msgIndex]}
              </motion.p>
            </AnimatePresence>
            <button
              onClick={() => setVisible(false)}
              className="absolute right-4 top-1/2 -translate-y-1/2 text-white/60 hover:text-white transition-colors"
              aria-label="Close announcement"
            >
              <X size={14} />
            </button>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
