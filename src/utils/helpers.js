/**
 * Format a number as Indian Rupees
 * e.g. formatPrice(4999) → "₹4,999"
 */
export function formatPrice(amount) {
  return `₹${Number(amount).toLocaleString('en-IN')}`
}

/**
 * Truncate text to maxLength characters
 */
export function truncate(text, maxLength = 80) {
  if (!text) return ''
  return text.length > maxLength ? text.slice(0, maxLength).trimEnd() + '…' : text
}

/**
 * Generate a random order ID like FV82341
 */
export function generateOrderId() {
  return `FV${Math.floor(10000 + Math.random() * 90000)}`
}

/**
 * Debounce a function call
 */
export function debounce(fn, delay = 300) {
  let timer
  return (...args) => {
    clearTimeout(timer)
    timer = setTimeout(() => fn(...args), delay)
  }
}

/**
 * Calculate cart totals
 */
export function calcCartTotals(items) {
  const subtotal = items.reduce((sum, i) => sum + i.product.price * i.quantity, 0)
  const shipping = subtotal >= 999 ? 0 : 99
  const tax = Math.round(subtotal * 0.05)
  return { subtotal, shipping, tax, total: subtotal + shipping + tax }
}
