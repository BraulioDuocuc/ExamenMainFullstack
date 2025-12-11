const baseURL = 'http://localhost:8085'

export async function register({ name, email, password }) {
  const res = await fetch(`${baseURL}/api/v1/auth/register`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ name, email, password })
  })
  if (res.status === 409) throw new Error('email_taken')
  if (!res.ok) throw new Error('register_failed')
  return await res.json()
}

export async function login({ email, password }) {
  const res = await fetch(`${baseURL}/api/v1/auth/login`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ email, password })
  })
  if (res.status === 401) throw new Error('invalid_credentials')
  if (!res.ok) throw new Error('login_failed')
  const data = await res.json()
  if (data?.token) localStorage.setItem('auth_token', data.token)
  return data
}

export async function getMe() {
  const token = localStorage.getItem('auth_token')
  if (!token) throw new Error('no_token')
  const res = await fetch(`${baseURL}/api/v1/auth/me`, {
    headers: { Authorization: `Bearer ${token}` },
  })
  if (res.status === 401) throw new Error('unauthorized')
  if (!res.ok) throw new Error('me_failed')
  return await res.json()
}
