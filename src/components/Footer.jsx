import { Link } from 'react-router-dom'
import { Instagram, Facebook, Heart } from 'lucide-react'

const PinterestIcon = () => (
  <svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor">
    <path d="M12 0C5.373 0 0 5.373 0 12c0 5.084 3.163 9.426 7.627 11.174-.105-.949-.2-2.405.042-3.441.218-.937 1.407-5.965 1.407-5.965s-.359-.719-.359-1.782c0-1.668.967-2.914 2.171-2.914 1.023 0 1.518.769 1.518 1.69 0 1.029-.655 2.568-.994 3.995-.283 1.194.599 2.169 1.777 2.169 2.133 0 3.772-2.249 3.772-5.495 0-2.873-2.064-4.882-5.012-4.882-3.414 0-5.418 2.561-5.418 5.207 0 1.031.397 2.138.893 2.738.098.119.112.224.083.345l-.333 1.36c-.053.22-.174.267-.402.161-1.499-.698-2.436-2.889-2.436-4.649 0-3.785 2.75-7.262 7.929-7.262 4.163 0 7.398 2.967 7.398 6.931 0 4.136-2.607 7.464-6.227 7.464-1.216 0-2.359-.632-2.75-1.378l-.748 2.853c-.271 1.043-1.002 2.35-1.492 3.146C9.57 23.812 10.763 24 12 24c6.627 0 12-5.373 12-12S18.627 0 12 0z" />
  </svg>
)

export default function Footer() {
  return (
    <footer className="bg-gray-900 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-10 mb-12">
          {/* Brand */}
          <div className="col-span-2 md:col-span-1">
            <div className="flex items-center gap-2 mb-4">
              <svg width="28" height="28" viewBox="0 0 32 32" fill="none">
                <path d="M16 4 L20 8 L20 16 Q20 20 16 22 Q12 20 12 16 L12 8 Z" stroke="#F4C2C2" strokeWidth="1.5" fill="none" strokeLinejoin="round"/>
                <path d="M9 8 L12 8 M20 8 L23 8" stroke="#F4C2C2" strokeWidth="1.5" strokeLinecap="round"/>
                <ellipse cx="16" cy="24" rx="6" ry="4" stroke="#F4C2C2" strokeWidth="1.5" fill="none"/>
              </svg>
              <span className="font-sans text-xl">
                <span className="font-semibold">Fit</span>
                <span className="font-light text-blush tracking-widest">Verse</span>
              </span>
            </div>
            <p className="text-gray-400 font-sans font-light text-sm leading-relaxed mb-6">
              Premium women's fashion crafted with love, designed for the modern woman.
            </p>
            <div className="flex gap-3">
              {[
                { icon: <Instagram size={18} />, href: '#', label: 'Instagram' },
                { icon: <PinterestIcon />, href: '#', label: 'Pinterest' },
                { icon: <Facebook size={18} />, href: '#', label: 'Facebook' },
              ].map(social => (
                <a
                  key={social.label}
                  href={social.href}
                  aria-label={social.label}
                  className="w-9 h-9 bg-white/10 hover:bg-brown rounded-full flex items-center justify-center transition-colors duration-200"
                >
                  {social.icon}
                </a>
              ))}
            </div>
          </div>

          {/* Shop */}
          <div>
            <h4 className="font-sans font-semibold text-sm tracking-wider uppercase mb-4 text-white/90">Shop</h4>
            <ul className="space-y-2.5">
              {['New Arrivals', 'Dresses', 'Co-ords', 'Tops', 'Casual Wear', 'Party Wear'].map(item => (
                <li key={item}>
                  <Link to="/shop" className="text-gray-400 hover:text-white text-sm font-sans font-light transition-colors">
                    {item}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* About */}
          <div>
            <h4 className="font-sans font-semibold text-sm tracking-wider uppercase mb-4 text-white/90">About</h4>
            <ul className="space-y-2.5">
              {[
                { label: 'Our Story', path: '/about' },
                { label: 'Sustainability', path: '/about' },
                { label: 'Careers', path: '/about' },
                { label: 'Press', path: '/about' },
              ].map(item => (
                <li key={item.label}>
                  <Link to={item.path} className="text-gray-400 hover:text-white text-sm font-sans font-light transition-colors">
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Help */}
          <div>
            <h4 className="font-sans font-semibold text-sm tracking-wider uppercase mb-4 text-white/90">Help</h4>
            <ul className="space-y-2.5">
              {['FAQs', 'Shipping & Returns', 'Size Guide', 'Contact Us', 'Track Order'].map(item => (
                <li key={item}>
                  <a href="#" className="text-gray-400 hover:text-white text-sm font-sans font-light transition-colors">
                    {item}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="border-t border-white/10 pt-8 flex flex-col sm:flex-row justify-between items-center gap-4">
          <p className="text-gray-500 text-xs font-sans">
            © 2024 FitVerse. All rights reserved.
          </p>
          <p className="text-gray-500 text-xs font-sans flex items-center gap-1.5">
            Made with <Heart size={11} className="fill-blush stroke-blush" /> in India
          </p>
          <div className="flex gap-4">
            {['Privacy Policy', 'Terms of Service'].map(t => (
              <a key={t} href="#" className="text-gray-500 hover:text-white text-xs font-sans transition-colors">
                {t}
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  )
}
