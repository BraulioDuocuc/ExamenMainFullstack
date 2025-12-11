const baseURL = 'http://localhost:8084'

export async function checkout(cartId) {
  const token = localStorage.getItem('auth_token')
  const res = await fetch(`${baseURL}/api/v1/payments/checkout?cartId=${encodeURIComponent(cartId)}`, {
    method: 'POST',
    headers: token ? { Authorization: `Bearer ${token}` } : {}
  })
  if (!res.ok) throw new Error('checkout_failed')
  return await res.json()
}

export async function getOrder(orderId) {
  const res = await fetch(`${baseURL}/api/v1/payments/orders/${orderId}`)
  if (!res.ok) throw new Error('order_get_failed')
  return await res.json()
}

export async function getOrdersByUser(userId) {
  const res = await fetch(`${baseURL}/api/v1/payments/orders?userId=${encodeURIComponent(userId)}`)
  if (!res.ok) throw new Error('orders_get_failed')
  return await res.json()
}
