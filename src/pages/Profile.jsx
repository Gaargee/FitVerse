import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { motion } from 'framer-motion'
import { User, Package, Heart, Settings, LogOut, ChevronRight, ShoppingBag } from 'lucide-react'
import { useAuth } from '../lib/authContext'
import { mockProducts } from '../lib/mockData'

const tabs = [
  { id: 'orders', label: 'My Orders', icon: <Package size={16} /> },
  { id: 'wishlist', label: 'Wishlist', icon: <Heart size={16} /> },
  { id: 'settings', label: 'Settings', icon: <Settings size={16} /> },
]

// Mock orders data
const mockOrders = [
  { id: 'FV82341', date: '2024-01-28', status: 'Delivered', total: 7498, items: [mockProducts[0], mockProducts[2]] },
  { id: 'FV71205', date: '2024-01-15', status: 'Shipped', total: 4999, items: [mockProducts[5]] },
  { id: 'FV63894', date: '2024-01-08', status: 'Processing', total: 2599, items: [mockProducts[4]] },
]

const statusColors = {
  Delivered: 'bg-green-100 text-green-700',
  Shipped: 'bg-blue-100 text-blue-700',
  Processing: 'bg-yellow-100 text-yellow-700',
  Cancelled: 'bg-red-100 text-red-600',
}

export default function Profile() {
  const { user, signOut } = useAuth()
  const navigate = useNavigate()
  const [activeTab, setActiveTab] = useState('orders')
  const [form, setForm] = useState({ name: user?.user_metadata?.name || '', email: user?.email || '' })

  const handleSignOut = async () => {
    await signOut()
    navigate('/')
  }

  if (!user) {
    return (
      <div className="pt-32 text-center min-h-screen bg-cream">
        <User size={48} className="text-gray-200 mx-auto mb-4" />
        <p className="font-serif text-2xl text-gray-400 mb-3">You're not signed in</p>
        <div className="flex gap-3 justify-center">
          <Link to="/login" className="bg-brown text-white px-7 py-3 rounded-full font-sans text-sm font-medium hover:bg-brown-dark transition-colors">
            Sign In
          </Link>
          <Link to="/signup" className="border border-brown text-brown px-7 py-3 rounded-full font-sans text-sm font-medium hover:bg-brown hover:text-white transition-colors">
            Sign Up
          </Link>
        </div>
      </div>
    )
  }

  const initials = (user?.user_metadata?.name || user?.email || 'U').slice(0, 2).toUpperCase()

  return (
    <div className="pt-20 min-h-screen bg-cream">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid lg:grid-cols-4 gap-8">
          {/* Sidebar */}
          <motion.aside
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            className="lg:col-span-1"
          >
            <div className="bg-white rounded-2xl p-6 shadow-sm border border-beige/30 mb-4">
              <div className="flex flex-col items-center text-center mb-4">
                <div className="w-16 h-16 bg-brown rounded-full flex items-center justify-center text-white font-serif text-xl mb-3">
                  {initials}
                </div>
                <p className="font-sans font-semibold text-gray-900 text-sm">
                  {user?.user_metadata?.name || 'Fashion Lover'}
                </p>
                <p className="text-xs text-gray-400 font-sans mt-0.5">{user?.email}</p>
              </div>
            </div>

            <div className="bg-white rounded-2xl overflow-hidden shadow-sm border border-beige/30">
              {tabs.map(tab => (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`w-full flex items-center justify-between px-5 py-3.5 text-sm font-sans transition-colors border-b border-beige/30 last:border-b-0 ${
                    activeTab === tab.id
                      ? 'bg-beige text-brown font-medium'
                      : 'text-gray-600 hover:bg-beige/40'
                  }`}
                >
                  <div className="flex items-center gap-2.5">
                    {tab.icon}
                    {tab.label}
                  </div>
                  <ChevronRight size={14} className="text-gray-300" />
                </button>
              ))}
              <button
                onClick={handleSignOut}
                className="w-full flex items-center gap-2.5 px-5 py-3.5 text-sm font-sans text-red-500 hover:bg-red-50 transition-colors"
              >
                <LogOut size={16} />
                Sign Out
              </button>
            </div>
          </motion.aside>

          {/* Main Content */}
          <motion.main
            key={activeTab}
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.35 }}
            className="lg:col-span-3"
          >
            {/* Orders */}
            {activeTab === 'orders' && (
              <div>
                <h2 className="font-serif text-2xl text-gray-900 mb-6">My Orders</h2>
                {mockOrders.length === 0 ? (
                  <div className="bg-white rounded-2xl p-12 text-center border border-beige/30">
                    <ShoppingBag size={40} className="text-gray-200 mx-auto mb-3" />
                    <p className="font-serif text-xl text-gray-400">No orders yet</p>
                    <Link to="/shop" className="text-brown text-sm font-sans hover:underline mt-2 block">Start Shopping →</Link>
                  </div>
                ) : (
                  <div className="space-y-4">
                    {mockOrders.map(order => (
                      <div key={order.id} className="bg-white rounded-2xl p-5 border border-beige/30 shadow-sm">
                        <div className="flex items-center justify-between mb-4">
                          <div>
                            <p className="font-sans font-semibold text-gray-900 text-sm">Order #{order.id}</p>
                            <p className="text-xs text-gray-400 font-sans mt-0.5">{new Date(order.date).toLocaleDateString('en-IN', { day: 'numeric', month: 'long', year: 'numeric' })}</p>
                          </div>
                          <div className="flex items-center gap-3">
                            <span className={`text-xs px-3 py-1 rounded-full font-sans font-medium ${statusColors[order.status]}`}>
                              {order.status}
                            </span>
                            <span className="font-serif text-lg text-gray-900">₹{order.total.toLocaleString()}</span>
                          </div>
                        </div>
                        <div className="flex gap-3">
                          {order.items.map(item => (
                            <div key={item.id} className="w-14 h-16 rounded-lg overflow-hidden bg-beige flex-shrink-0">
                              <img src={item.image_url} alt={item.name} className="w-full h-full object-cover" />
                            </div>
                          ))}
                          <div className="flex-1 flex items-center">
                            <p className="text-xs text-gray-500 font-sans">
                              {order.items.map(i => i.name).join(', ')}
                            </p>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            )}

            {/* Wishlist */}
            {activeTab === 'wishlist' && (
              <div>
                <h2 className="font-serif text-2xl text-gray-900 mb-6">My Wishlist</h2>
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
                  {mockProducts.slice(0, 6).map(p => (
                    <Link key={p.id} to={`/product/${p.id}`} className="group bg-white rounded-xl overflow-hidden border border-beige/30 shadow-sm hover:shadow-md transition-shadow">
                      <div className="aspect-[3/4] overflow-hidden">
                        <img src={p.image_url} alt={p.name} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                      </div>
                      <div className="p-3">
                        <p className="font-sans font-medium text-gray-900 text-xs truncate">{p.name}</p>
                        <p className="font-serif text-sm text-brown mt-0.5">₹{p.price.toLocaleString()}</p>
                      </div>
                    </Link>
                  ))}
                </div>
              </div>
            )}

            {/* Settings */}
            {activeTab === 'settings' && (
              <div>
                <h2 className="font-serif text-2xl text-gray-900 mb-6">Account Settings</h2>
                <div className="bg-white rounded-2xl p-6 border border-beige/30 shadow-sm">
                  <h3 className="font-sans font-semibold text-gray-700 text-sm mb-4">Personal Information</h3>
                  <div className="space-y-4">
                    {[
                      { label: 'Full Name', name: 'name', type: 'text', value: form.name },
                      { label: 'Email Address', name: 'email', type: 'email', value: form.email },
                    ].map(f => (
                      <div key={f.name}>
                        <label className="block font-sans text-xs font-medium text-gray-500 mb-1.5">{f.label}</label>
                        <input
                          name={f.name}
                          type={f.type}
                          value={f.value}
                          onChange={e => setForm(prev => ({ ...prev, [e.target.name]: e.target.value }))}
                          className="w-full border border-gray-200 rounded-xl px-4 py-3 text-sm font-sans focus:outline-none focus:border-brown transition-colors"
                        />
                      </div>
                    ))}
                  </div>
                  <button className="mt-6 bg-brown hover:bg-brown-dark text-white px-6 py-3 rounded-full font-sans text-sm font-medium transition-colors">
                    Save Changes
                  </button>
                </div>

                <div className="bg-white rounded-2xl p-6 border border-beige/30 shadow-sm mt-4">
                  <h3 className="font-sans font-semibold text-gray-700 text-sm mb-4">Change Password</h3>
                  <div className="space-y-4">
                    {['Current Password', 'New Password', 'Confirm New Password'].map(label => (
                      <div key={label}>
                        <label className="block font-sans text-xs font-medium text-gray-500 mb-1.5">{label}</label>
                        <input type="password" placeholder="••••••••" className="w-full border border-gray-200 rounded-xl px-4 py-3 text-sm font-sans focus:outline-none focus:border-brown transition-colors" />
                      </div>
                    ))}
                  </div>
                  <button className="mt-6 border border-brown text-brown hover:bg-brown hover:text-white px-6 py-3 rounded-full font-sans text-sm font-medium transition-colors">
                    Update Password
                  </button>
                </div>
              </div>
            )}
          </motion.main>
        </div>
      </div>
    </div>
  )
}
