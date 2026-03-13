import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { motion } from 'framer-motion'
import { Eye, EyeOff, AlertCircle } from 'lucide-react'
import { useAuth } from '../lib/authContext'

export default function Login() {
  const { signIn } = useAuth()
  const navigate = useNavigate()
  const [form, setForm] = useState({ email: '', password: '' })
  const [showPass, setShowPass] = useState(false)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  const handleChange = e => setForm(f => ({ ...f, [e.target.name]: e.target.value }))

  const handleSubmit = async e => {
    e.preventDefault()
    setLoading(true)
    setError('')
    const { error } = await signIn(form.email, form.password)
    if (error) {
      setError(error.message || 'Invalid credentials. Try demo@fitverse.com / demo1234')
    } else {
      navigate('/')
    }
    setLoading(false)
  }

  return (
    <div className="pt-20 min-h-screen bg-cream flex">
      {/* Left image panel - desktop only */}
      <div className="hidden lg:block w-1/2 relative overflow-hidden">
        <img
          src="https://images.unsplash.com/photo-1483985988355-763728e1935b?w=900&q=80"
          alt=""
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-transparent to-cream/20" />
        <div className="absolute bottom-16 left-12 right-12">
          <blockquote className="bg-white/90 backdrop-blur-sm rounded-2xl p-6">
            <p className="font-serif text-lg text-gray-800 italic leading-relaxed">
              "FitVerse makes me feel like the best version of myself — every single day."
            </p>
            <footer className="mt-3 font-sans text-sm text-brown">— Ananya R., Mumbai</footer>
          </blockquote>
        </div>
      </div>

      {/* Right form panel */}
      <div className="flex-1 flex items-center justify-center px-6 py-12">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="w-full max-w-md"
        >
          {/* Logo */}
          <Link to="/" className="flex items-center gap-2 mb-10">
            <svg width="28" height="28" viewBox="0 0 32 32" fill="none">
              <path d="M16 4 L20 8 L20 16 Q20 20 16 22 Q12 20 12 16 L12 8 Z" stroke="#A67C52" strokeWidth="1.5" fill="none" strokeLinejoin="round"/>
              <path d="M9 8 L12 8 M20 8 L23 8" stroke="#A67C52" strokeWidth="1.5" strokeLinecap="round"/>
              <ellipse cx="16" cy="24" rx="6" ry="4" stroke="#A67C52" strokeWidth="1.5" fill="none"/>
            </svg>
            <span className="font-sans text-xl text-gray-900">
              <span className="font-semibold">Fit</span>
              <span className="font-light text-brown tracking-widest">Verse</span>
            </span>
          </Link>

          <h1 className="font-serif text-3xl text-gray-900 mb-1">Welcome back</h1>
          <p className="text-gray-500 font-sans text-sm mb-8">Sign in to your FitVerse account</p>

          {error && (
            <motion.div
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              className="flex items-start gap-2 bg-red-50 border border-red-200 rounded-xl p-3.5 mb-5"
            >
              <AlertCircle size={16} className="text-red-500 flex-shrink-0 mt-0.5" />
              <p className="text-red-600 text-xs font-sans">{error}</p>
            </motion.div>
          )}

          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="block font-sans text-xs font-medium text-gray-600 mb-1.5">Email Address</label>
              <input
                name="email"
                type="email"
                value={form.email}
                onChange={handleChange}
                placeholder="you@example.com"
                required
                className="w-full border border-gray-200 rounded-xl px-4 py-3.5 text-sm font-sans focus:outline-none focus:border-brown transition-colors bg-white"
              />
            </div>

            <div>
              <div className="flex justify-between mb-1.5">
                <label className="font-sans text-xs font-medium text-gray-600">Password</label>
                <a href="#" className="text-xs text-brown hover:text-brown-dark font-sans">Forgot password?</a>
              </div>
              <div className="relative">
                <input
                  name="password"
                  type={showPass ? 'text' : 'password'}
                  value={form.password}
                  onChange={handleChange}
                  placeholder="••••••••"
                  required
                  className="w-full border border-gray-200 rounded-xl px-4 py-3.5 text-sm font-sans focus:outline-none focus:border-brown transition-colors bg-white pr-12"
                />
                <button
                  type="button"
                  onClick={() => setShowPass(!showPass)}
                  className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600"
                >
                  {showPass ? <EyeOff size={16} /> : <Eye size={16} />}
                </button>
              </div>
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full flex items-center justify-center bg-brown hover:bg-brown-dark disabled:opacity-60 text-white py-4 rounded-xl font-sans font-medium text-sm transition-colors mt-2"
            >
              {loading ? (
                <svg className="animate-spin w-5 h-5" viewBox="0 0 24 24" fill="none">
                  <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"/>
                  <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z"/>
                </svg>
              ) : 'Sign In'}
            </button>
          </form>

          <p className="text-center text-sm font-sans text-gray-500 mt-6">
            Don't have an account?{' '}
            <Link to="/signup" className="text-brown hover:text-brown-dark font-medium transition-colors">
              Sign Up
            </Link>
          </p>

          <div className="mt-6 p-3 bg-beige/50 rounded-xl">
            <p className="text-xs text-gray-500 font-sans text-center">
              Demo credentials: <span className="text-brown font-medium">demo@fitverse.com</span> / <span className="text-brown font-medium">demo1234</span>
            </p>
          </div>
        </motion.div>
      </div>
    </div>
  )
}
