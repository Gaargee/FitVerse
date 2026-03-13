import { useState, useEffect } from 'react'
import { Link, useLocation, useNavigate } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import { ShoppingBag, Heart, Search, User, Menu, X, ChevronDown } from 'lucide-react'
import { useCart } from '../lib/cartStore'
import { useAuth } from '../lib/authContext'

const navLinks = [
  { label: 'Home', path: '/' },
  { label: 'Shop', path: '/shop' },
  { label: 'About', path: '/about' },
]

export default function Header() {
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)
  const [searchOpen, setSearchOpen] = useState(false)
  const { count } = useCart()
  const { user, signOut } = useAuth()
  const location = useLocation()
  const navigate = useNavigate()

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 30)
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  useEffect(() => {
    setMenuOpen(false)
  }, [location])

  const isHome = location.pathname === '/'

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
          scrolled || !isHome
            ? 'bg-white/95 backdrop-blur-md shadow-sm'
            : 'bg-transparent'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16 lg:h-20">
            {/* Logo */}
            <Link to="/" className="flex items-center gap-2 group">
              <div className="relative">
                <svg width="32" height="32" viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path d="M16 4 L20 8 L20 16 Q20 20 16 22 Q12 20 12 16 L12 8 Z" stroke="#A67C52" strokeWidth="1.5" fill="none" strokeLinejoin="round"/>
                  <path d="M9 8 L12 8 M20 8 L23 8" stroke="#A67C52" strokeWidth="1.5" strokeLinecap="round"/>
                  <ellipse cx="16" cy="24" rx="6" ry="4" stroke="#A67C52" strokeWidth="1.5" fill="none"/>
                </svg>
              </div>
              <span className={`font-sans transition-colors ${scrolled || !isHome ? 'text-gray-900' : 'text-white'}`}>
                <span className="font-semibold tracking-tight text-xl">Fit</span>
                <span className="font-light tracking-widest text-xl text-brown">Verse</span>
              </span>
            </Link>

            {/* Desktop Nav */}
            <nav className="hidden lg:flex items-center gap-8">
              {navLinks.map(link => (
                <Link
                  key={link.path}
                  to={link.path}
                  className={`text-sm font-medium tracking-wide transition-colors relative group ${
                    scrolled || !isHome ? 'text-gray-700 hover:text-brown' : 'text-white/90 hover:text-white'
                  }`}
                >
                  {link.label}
                  <span className="absolute -bottom-1 left-0 w-0 h-px bg-brown transition-all duration-300 group-hover:w-full" />
                </Link>
              ))}
            </nav>

            {/* Icons */}
            <div className="flex items-center gap-4">
              <button
                onClick={() => setSearchOpen(!searchOpen)}
                className={`p-1 transition-colors ${scrolled || !isHome ? 'text-gray-700 hover:text-brown' : 'text-white hover:text-blush'}`}
              >
                <Search size={20} />
              </button>

              <Link
                to={user ? '/profile' : '/login'}
                className={`p-1 transition-colors hidden sm:block ${scrolled || !isHome ? 'text-gray-700 hover:text-brown' : 'text-white hover:text-blush'}`}
              >
                <User size={20} />
              </Link>

              <Link
                to="/cart"
                className={`p-1 relative transition-colors ${scrolled || !isHome ? 'text-gray-700 hover:text-brown' : 'text-white hover:text-blush'}`}
              >
                <ShoppingBag size={20} />
                {count > 0 && (
                  <span className="absolute -top-1 -right-1 bg-brown text-white text-xs w-4 h-4 rounded-full flex items-center justify-center font-medium">
                    {count}
                  </span>
                )}
              </Link>

              <button
                onClick={() => setMenuOpen(!menuOpen)}
                className={`lg:hidden p-1 transition-colors ${scrolled || !isHome ? 'text-gray-700' : 'text-white'}`}
              >
                {menuOpen ? <X size={22} /> : <Menu size={22} />}
              </button>
            </div>
          </div>
        </div>

        {/* Search bar */}
        <AnimatePresence>
          {searchOpen && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: 'auto', opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              className="border-t border-beige bg-white overflow-hidden"
            >
              <div className="max-w-2xl mx-auto px-4 py-3">
                <input
                  autoFocus
                  type="text"
                  placeholder="Search for dresses, tops, co-ords..."
                  className="w-full bg-transparent text-gray-800 placeholder-gray-400 text-sm outline-none font-sans"
                  onKeyDown={e => {
                    if (e.key === 'Enter') {
                      navigate(`/shop?q=${e.target.value}`)
                      setSearchOpen(false)
                    }
                    if (e.key === 'Escape') setSearchOpen(false)
                  }}
                />
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </header>

      {/* Mobile Menu */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'tween', duration: 0.3 }}
            className="fixed inset-0 z-40 bg-white pt-20 px-6 flex flex-col gap-6 lg:hidden"
          >
            {navLinks.map((link, i) => (
              <motion.div
                key={link.path}
                initial={{ opacity: 0, x: 30 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: i * 0.08 }}
              >
                <Link
                  to={link.path}
                  className="text-2xl font-serif text-gray-900 hover:text-brown transition-colors block"
                >
                  {link.label}
                </Link>
              </motion.div>
            ))}
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.3 }}>
              {user ? (
                <div className="flex flex-col gap-3 mt-4">
                  <Link to="/profile" className="text-sm text-gray-600">My Profile</Link>
                  <button onClick={signOut} className="text-sm text-left text-brown">Sign Out</button>
                </div>
              ) : (
                <div className="flex gap-4 mt-4">
                  <Link to="/login" className="btn-outline text-sm">Login</Link>
                  <Link to="/signup" className="btn-primary text-sm">Sign Up</Link>
                </div>
              )}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
