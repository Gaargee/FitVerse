import { useState, useMemo, useEffect } from 'react'
import { useSearchParams } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import { SlidersHorizontal, X, ChevronDown } from 'lucide-react'
import { mockProducts, mockCategories } from '../lib/mockData'
import ProductCard from '../components/ProductCard'

const sortOptions = [
  { label: 'Newest First', value: 'newest' },
  { label: 'Price: Low to High', value: 'price_asc' },
  { label: 'Price: High to Low', value: 'price_desc' },
  { label: 'Top Rated', value: 'rating' },
]

export default function Shop() {
  const [searchParams, setSearchParams] = useSearchParams()
  const [filtersOpen, setFiltersOpen] = useState(false)
  const [selectedCategory, setSelectedCategory] = useState(searchParams.get('category') || '')
  const [priceRange, setPriceRange] = useState([0, 10000])
  const [minRating, setMinRating] = useState(0)
  const [sort, setSort] = useState('newest')

  useEffect(() => {
    const cat = searchParams.get('category')
    if (cat) setSelectedCategory(cat)
    if (searchParams.get('filter') === 'new') {
      // handled in filteredProducts
    }
  }, [searchParams])

  const filteredProducts = useMemo(() => {
    let items = [...mockProducts]

    if (selectedCategory) {
      items = items.filter(p => String(p.category_id) === String(selectedCategory))
    }
    if (searchParams.get('filter') === 'new') {
      items = items.filter(p => p.is_new)
    }
    const q = searchParams.get('q')
    if (q) {
      items = items.filter(p => p.name.toLowerCase().includes(q.toLowerCase()))
    }
    items = items.filter(p => p.price >= priceRange[0] && p.price <= priceRange[1])
    items = items.filter(p => p.rating >= minRating)

    switch (sort) {
      case 'price_asc': return items.sort((a, b) => a.price - b.price)
      case 'price_desc': return items.sort((a, b) => b.price - a.price)
      case 'rating': return items.sort((a, b) => b.rating - a.rating)
      default: return items.sort((a, b) => new Date(b.created_at) - new Date(a.created_at))
    }
  }, [selectedCategory, priceRange, minRating, sort, searchParams])

  const clearFilters = () => {
    setSelectedCategory('')
    setPriceRange([0, 10000])
    setMinRating(0)
    setSearchParams({})
  }

  return (
    <div className="pt-20 min-h-screen bg-cream">
      {/* Page header */}
      <div className="bg-white border-b border-beige">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            <span className="text-brown text-xs tracking-[0.3em] uppercase font-sans">
              {filteredProducts.length} Products
            </span>
            <h1 className="font-serif text-4xl lg:text-5xl mt-2 text-gray-900">
              {selectedCategory
                ? mockCategories.find(c => String(c.id) === String(selectedCategory))?.name || 'Collection'
                : 'All Products'}
            </h1>
          </motion.div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Toolbar */}
        <div className="flex items-center justify-between mb-8 gap-4 flex-wrap">
          <button
            onClick={() => setFiltersOpen(!filtersOpen)}
            className="flex items-center gap-2 text-sm font-sans text-gray-700 hover:text-brown transition-colors border border-gray-200 rounded-full px-4 py-2"
          >
            <SlidersHorizontal size={15} />
            Filters
            {(selectedCategory || minRating > 0) && (
              <span className="w-4 h-4 bg-brown text-white text-xs rounded-full flex items-center justify-center">
                •
              </span>
            )}
          </button>

          <div className="flex items-center gap-3 ml-auto">
            <span className="text-sm text-gray-500 font-sans hidden sm:block">Sort by:</span>
            <div className="relative">
              <select
                value={sort}
                onChange={e => setSort(e.target.value)}
                className="appearance-none bg-white border border-gray-200 rounded-full text-sm font-sans text-gray-700 px-4 py-2 pr-8 focus:outline-none focus:border-brown cursor-pointer"
              >
                {sortOptions.map(o => (
                  <option key={o.value} value={o.value}>{o.label}</option>
                ))}
              </select>
              <ChevronDown size={14} className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none" />
            </div>
          </div>
        </div>

        <div className="flex gap-8">
          {/* Sidebar Filters */}
          <AnimatePresence>
            {filtersOpen && (
              <motion.aside
                initial={{ width: 0, opacity: 0 }}
                animate={{ width: 260, opacity: 1 }}
                exit={{ width: 0, opacity: 0 }}
                transition={{ duration: 0.3 }}
                className="flex-shrink-0 overflow-hidden"
              >
                <div className="w-[260px] bg-white rounded-2xl p-6 shadow-sm border border-beige/50 sticky top-24">
                  <div className="flex items-center justify-between mb-6">
                    <h3 className="font-sans font-semibold text-gray-900">Filters</h3>
                    <button onClick={clearFilters} className="text-xs text-brown hover:text-brown-dark font-sans">
                      Clear all
                    </button>
                  </div>

                  {/* Category */}
                  <div className="mb-6">
                    <h4 className="font-sans font-medium text-sm text-gray-700 mb-3">Category</h4>
                    <div className="space-y-2">
                      <button
                        onClick={() => setSelectedCategory('')}
                        className={`block w-full text-left text-sm font-sans px-3 py-2 rounded-lg transition-colors ${
                          !selectedCategory ? 'bg-beige text-brown font-medium' : 'text-gray-600 hover:bg-beige/50'
                        }`}
                      >
                        All Categories
                      </button>
                      {mockCategories.map(cat => (
                        <button
                          key={cat.id}
                          onClick={() => setSelectedCategory(String(cat.id))}
                          className={`block w-full text-left text-sm font-sans px-3 py-2 rounded-lg transition-colors ${
                            String(selectedCategory) === String(cat.id)
                              ? 'bg-beige text-brown font-medium'
                              : 'text-gray-600 hover:bg-beige/50'
                          }`}
                        >
                          {cat.name}
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Price Range */}
                  <div className="mb-6">
                    <h4 className="font-sans font-medium text-sm text-gray-700 mb-3">
                      Price Range: ₹{priceRange[0].toLocaleString()} – ₹{priceRange[1].toLocaleString()}
                    </h4>
                    <input
                      type="range"
                      min={0}
                      max={10000}
                      step={500}
                      value={priceRange[1]}
                      onChange={e => setPriceRange([priceRange[0], Number(e.target.value)])}
                      className="w-full accent-brown"
                    />
                  </div>

                  {/* Rating */}
                  <div>
                    <h4 className="font-sans font-medium text-sm text-gray-700 mb-3">Minimum Rating</h4>
                    <div className="flex gap-2 flex-wrap">
                      {[0, 4, 4.5].map(r => (
                        <button
                          key={r}
                          onClick={() => setMinRating(r)}
                          className={`text-xs font-sans px-3 py-1.5 rounded-full border transition-colors ${
                            minRating === r
                              ? 'bg-brown border-brown text-white'
                              : 'border-gray-200 text-gray-600 hover:border-brown'
                          }`}
                        >
                          {r === 0 ? 'All' : `${r}★+`}
                        </button>
                      ))}
                    </div>
                  </div>
                </div>
              </motion.aside>
            )}
          </AnimatePresence>

          {/* Products Grid */}
          <div className="flex-1">
            {filteredProducts.length === 0 ? (
              <div className="text-center py-20">
                <p className="font-serif text-2xl text-gray-400 mb-3">No products found</p>
                <button onClick={clearFilters} className="text-brown text-sm font-sans underline">
                  Clear filters
                </button>
              </div>
            ) : (
              <motion.div
                layout
                className="grid grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5"
              >
                <AnimatePresence mode="popLayout">
                  {filteredProducts.map((product, i) => (
                    <motion.div
                      key={product.id}
                      layout
                      initial={{ opacity: 0, scale: 0.95 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0, scale: 0.95 }}
                      transition={{ duration: 0.3, delay: i * 0.04 }}
                    >
                      <ProductCard product={product} />
                    </motion.div>
                  ))}
                </AnimatePresence>
              </motion.div>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}
