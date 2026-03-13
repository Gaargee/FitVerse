import { useState, useEffect } from 'react'
import { supabase } from '../lib/supabaseClient'
import { mockProducts } from '../lib/mockData'

/**
 * Fetches products from Supabase if configured, otherwise falls back to mock data.
 */
export function useProducts({ categoryId, sortBy, minPrice, maxPrice, minRating } = {}) {
  const [products, setProducts] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  useEffect(() => {
    let cancelled = false

    async function fetchProducts() {
      setLoading(true)
      setError(null)

      try {
        let query = supabase.from('products').select('*')

        if (categoryId) query = query.eq('category_id', categoryId)
        if (minPrice != null) query = query.gte('price', minPrice)
        if (maxPrice != null) query = query.lte('price', maxPrice)
        if (minRating != null) query = query.gte('rating', minRating)

        switch (sortBy) {
          case 'price_asc':  query = query.order('price', { ascending: true });  break
          case 'price_desc': query = query.order('price', { ascending: false }); break
          case 'rating':     query = query.order('rating', { ascending: false }); break
          default:           query = query.order('created_at', { ascending: false })
        }

        const { data, error: sbError } = await query

        if (cancelled) return

        if (sbError || !data) {
          // Supabase not configured — use mock data
          setProducts(mockProducts)
        } else {
          setProducts(data)
        }
      } catch {
        if (!cancelled) setProducts(mockProducts)
      }

      if (!cancelled) setLoading(false)
    }

    fetchProducts()
    return () => { cancelled = true }
  }, [categoryId, sortBy, minPrice, maxPrice, minRating])

  return { products, loading, error }
}
