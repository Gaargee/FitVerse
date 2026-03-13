import { useState, useEffect } from 'react'
import { supabase } from '../lib/supabaseClient'
import { useAuth } from '../lib/authContext'

export function useOrders() {
  const { user } = useAuth()
  const [orders, setOrders] = useState([])
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState(null)

  useEffect(() => {
    if (!user) return

    let cancelled = false
    setLoading(true)

    supabase
      .from('orders')
      .select('*, order_items(*, products(*))')
      .eq('user_id', user.id)
      .order('created_at', { ascending: false })
      .then(({ data, error: sbError }) => {
        if (cancelled) return
        if (sbError || !data) {
          setOrders([])
        } else {
          setOrders(data)
        }
        setLoading(false)
      })
      .catch(() => {
        if (!cancelled) { setOrders([]); setLoading(false) }
      })

    return () => { cancelled = true }
  }, [user])

  const createOrder = async ({ items, totalPrice, address }) => {
    if (!user) return { error: new Error('Not authenticated') }

    const { data: order, error: orderError } = await supabase
      .from('orders')
      .insert({ user_id: user.id, total_price: totalPrice, address, status: 'Processing' })
      .select()
      .single()

    if (orderError) return { error: orderError }

    const orderItems = items.map(item => ({
      order_id: order.id,
      product_id: item.product.id,
      quantity: item.quantity,
      size: item.size,
      price: item.product.price,
    }))

    const { error: itemsError } = await supabase.from('order_items').insert(orderItems)
    if (itemsError) return { error: itemsError }

    return { data: order, error: null }
  }

  return { orders, loading, error, createOrder }
}
