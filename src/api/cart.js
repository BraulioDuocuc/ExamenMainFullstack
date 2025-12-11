const baseURL = 'http://localhost:8082'

export async function createCart() {
  const token = localStorage.getItem('auth_token')
  const res = await fetch(`${baseURL}/api/v1/cart`, { method: 'POST', headers: token ? { Authorization: `Bearer ${token}` } : {} })
  if (!res.ok) throw new Error('cart_create_failed')
  return await res.json()
}

export async function getCart(id) {
  const token = localStorage.getItem('auth_token')
  const res = await fetch(`${baseURL}/api/v1/cart/${id}`, { headers: token ? { Authorization: `Bearer ${token}` } : {} })
  if (!res.ok) throw new Error('cart_get_failed')
  return await res.json()
}

export async function addItem(cartId, obraId, quantity) {
  const token = localStorage.getItem('auth_token')
  const res = await fetch(`${baseURL}/api/v1/cart/${cartId}/items`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', ...(token ? { Authorization: `Bearer ${token}` } : {}) },
    body: JSON.stringify({ obraId, quantity })
  })
  if (!res.ok) throw new Error('cart_add_failed')
  return await res.json()
}

export async function updateItem(cartId, itemId, quantity) {
  const token = localStorage.getItem('auth_token')
  const res = await fetch(`${baseURL}/api/v1/cart/${cartId}/items/${itemId}`, {
    method: 'PUT',
    headers: { 'Content-Type': 'application/json', ...(token ? { Authorization: `Bearer ${token}` } : {}) },
    body: JSON.stringify({ quantity })
  })
  if (!res.ok) throw new Error('cart_update_failed')
  return await res.json()
}

export async function removeItem(cartId, itemId) {
  const token = localStorage.getItem('auth_token')
  const res = await fetch(`${baseURL}/api/v1/cart/${cartId}/items/${itemId}`, { method: 'DELETE', headers: token ? { Authorization: `Bearer ${token}` } : {} })
  if (!res.ok) throw new Error('cart_remove_failed')
}

export async function clearCart(cartId) {
  const token = localStorage.getItem('auth_token')
  const res = await fetch(`${baseURL}/api/v1/cart/${cartId}/clear`, { method: 'DELETE', headers: token ? { Authorization: `Bearer ${token}` } : {} })
  if (!res.ok) throw new Error('cart_clear_failed')
}
