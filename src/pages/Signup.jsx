import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { motion } from 'framer-motion'
import { Eye, EyeOff, AlertCircle, CheckCircle } from 'lucide-react'
import { useAuth } from '../lib/authContext'

export default function Signup() {
  const { signUp } = useAuth()
  const navigate = useNavigate()
  const [form, setForm] = useState({ name: '', email: '', password: '', confirm: '' })
  const [showPass, setShowPass] = useState(false)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const [success, setSuccess] = useState(false)

  const handleChange = e => setForm(f => ({ ...f, [e.target.name]: e.target.value }))

  const passwordStrength = (p) => {
    if (!p) return 0
    let score = 0
    if (p.length >= 8) score++
    if (/[A-Z]/.test(p)) score++
    if (/[0-9]/.test(p)) score++
    if (/[^A-Za-z0-9]/.test(p)) score++
    return score
  }

  const strength = passwordStrength(form.password)
  const strengthLabel = ['', 'Weak', 'Fair', 'Good', 'Strong'][strength]
  const strengthColor = ['', 'bg-red-400', 'bg-orange-400', 'bg-yellow-400', 'bg-green-500'][strength]

  const handleSubmit = async e => {
    e.preventDefault()
    if (form.password !== form.confirm) { setError("Passwords don't match"); return }
    if (form.password.length < 6) { setError("Password must be at least 6 characters"); return }
    setLoading(true)
    setError('')
    const { error } = await signUp(form.email, form.password, form.name)
    if (error) {
      setError(error.message || 'Could not create account. Please try again.')
    } else {
      setSuccess(true)
      setTimeout(() => navigate('/login'), 2500)
    }
    setLoading(false)
  }

  return (
    <div className="pt-20 min-h-screen bg-cream flex">
      {/* Left image */}
      <div className="hidden lg:block w-1/2 relative overflow-hidden">
        <img
          src="https://images.unsplash.com/photo-1490481651871-ab68de25d43d?w=900&q=80"
          alt=""
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-black/20" />
        <div className="absolute top-1/2 left-12 -translate-y-1/2">
          <div className="text-white max-w-xs">
            <p className="font-serif text-4xl leading-snug mb-4">Discover Your Perfect Style</p>
            <p className="font-sans font-light text-white/70 text-sm">Join thousands of women who found their signature look with FitVerse.</p>
          </div>
        </div>
      </div>

      {/* Form */}
      <div className="flex-1 flex items-center justify-center px-6 py-12">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="w-full max-w-md"
        >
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

          {success ? (
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              className="text-center py-10"
            >
              <CheckCircle size={52} className="text-green-500 mx-auto mb-4" />
              <h2 className="font-serif text-2xl text-gray-900 mb-2">Account Created!</h2>
              <p className="text-gray-500 font-sans text-sm">Check your email to confirm your account. Redirecting to login…</p>
            </motion.div>
          ) : (
            <>
              <h1 className="font-serif text-3xl text-gray-900 mb-1">Create Account</h1>
              <p className="text-gray-500 font-sans text-sm mb-8">Join FitVerse and discover your perfect style</p>

              {error && (
                <motion.div
                  initial={{ opacity: 0, y: -8 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="flex items-start gap-2 bg-red-50 border border-red-200 rounded-xl p-3.5 mb-5"
                >
                  <AlertCircle size={16} className="text-red-500 mt-0.5 flex-shrink-0" />
                  <p className="text-red-600 text-xs font-sans">{error}</p>
                </motion.div>
              )}

              <form onSubmit={handleSubmit} className="space-y-4">
                {[
                  { label: 'Full Name', name: 'name', type: 'text', placeholder: 'Priya Sharma' },
                  { label: 'Email Address', name: 'email', type: 'email', placeholder: 'priya@example.com' },
                ].map(f => (
                  <div key={f.name}>
                    <label className="block font-sans text-xs font-medium text-gray-600 mb-1.5">{f.label}</label>
                    <input
                      name={f.name}
                      type={f.type}
                      value={form[f.name]}
                      onChange={handleChange}
                      placeholder={f.placeholder}
                      required
                      className="w-full border border-gray-200 rounded-xl px-4 py-3.5 text-sm font-sans focus:outline-none focus:border-brown transition-colors bg-white"
                    />
                  </div>
                ))}

                <div>
                  <label className="block font-sans text-xs font-medium text-gray-600 mb-1.5">Password</label>
                  <div className="relative">
                    <input
                      name="password"
                      type={showPass ? 'text' : 'password'}
                      value={form.password}
                      onChange={handleChange}
                      placeholder="Min 6 characters"
                      required
                      className="w-full border border-gray-200 rounded-xl px-4 py-3.5 text-sm font-sans focus:outline-none focus:border-brown transition-colors bg-white pr-12"
                    />
                    <button type="button" onClick={() => setShowPass(!showPass)} className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400">
                      {showPass ? <EyeOff size={16} /> : <Eye size={16} />}
                    </button>
                  </div>
                  {form.password && (
                    <div className="mt-2 flex items-center gap-2">
                      <div className="flex-1 h-1 rounded-full bg-gray-200 overflow-hidden">
                        <div className={`h-full rounded-full transition-all ${strengthColor}`} style={{ width: `${(strength / 4) * 100}%` }} />
                      </div>
                      <span className="text-xs font-sans text-gray-400">{strengthLabel}</span>
                    </div>
                  )}
                </div>

                <div>
                  <label className="block font-sans text-xs font-medium text-gray-600 mb-1.5">Confirm Password</label>
                  <input
                    name="confirm"
                    type="password"
                    value={form.confirm}
                    onChange={handleChange}
                    placeholder="••••••••"
                    required
                    className="w-full border border-gray-200 rounded-xl px-4 py-3.5 text-sm font-sans focus:outline-none focus:border-brown transition-colors bg-white"
                  />
                </div>

                <button
                  type="submit"
                  disabled={loading}
                  className="w-full flex items-center justify-center bg-brown hover:bg-brown-dark disabled:opacity-60 text-white py-4 rounded-xl font-sans font-medium text-sm transition-colors"
                >
                  {loading ? (
                    <svg className="animate-spin w-5 h-5" viewBox="0 0 24 24" fill="none">
                      <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"/>
                      <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z"/>
                    </svg>
                  ) : 'Create Account'}
                </button>
              </form>

              <p className="text-center text-sm font-sans text-gray-500 mt-6">
                Already have an account?{' '}
                <Link to="/login" className="text-brown hover:text-brown-dark font-medium transition-colors">Sign In</Link>
              </p>
            </>
          )}
        </motion.div>
      </div>
    </div>
  )
}
