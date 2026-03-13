import { useEffect } from 'react'
import { supabase } from '../lib/supabaseClient'
import { useAuth } from '../lib/authContext'
import { useCart } from '../lib/cartStore'

/**
 * Syncs the local cart with Supabase cart_items when the user is logged in.
 * On login: merges server cart with local cart.
 * On cart change: upserts to server.
 */
export function useSupabaseCart() {
  const { user } = useAuth()
  const { items, dispatch } = useCart()

  // On login — load cart from server and merge
  useEffect(() => {
    if (!user) return

    supabase
      .from('cart_items')
      .select('*, products(*)')
      .eq('user_id', user.id)
      .then(({ data }) => {
        if (!data) return
        data.forEach(row => {
          if (row.products) {
            dispatch({
              type: 'ADD_ITEM',
              product: row.products,
              size: row.size || 'M',
              quantity: row.quantity,
            })
          }
        })
      })
      .catch(() => {})
  }, [user])

  // On cart change — sync to server if logged in
  useEffect(() => {
    if (!user || items.length === 0) return

    const upserts = items.map(item => ({
      user_id: user.id,
      product_id: item.product.id,
      quantity: item.quantity,
      size: item.size,
    }))

    supabase
      .from('cart_items')
      .upsert(upserts, { onConflict: 'user_id,product_id,size' })
      .then(() => {})
      .catch(() => {})
  }, [items, user])
}
