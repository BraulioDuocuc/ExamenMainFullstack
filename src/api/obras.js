const baseURL = 'http://localhost:8081'

export async function getObras() {
  const res = await fetch(`${baseURL}/api/v1/obras`)
  if (res.status === 204) return []
  const data = await res.json()
  if (Array.isArray(data)) return data
  if (data && Array.isArray(data.content)) return data.content
  return []
}

export async function getObra(id) {
  const res = await fetch(`${baseURL}/api/v1/obras/${id}`)
  if (!res.ok) throw new Error('Not found')
  return await res.json()
}

export async function createObra(obra) {
  const payload = {
    titulo: obra.titulo,
    autor: obra.autor,
    tecnica: obra.tecnica || '',
    estilo: obra.estilo || '',
    anio: obra.anio || '',
    precio: Number(obra.precio),
    imagen: obra.imagen || '',
    url: obra.url || '',
    stock: obra.stock != null ? Number(obra.stock) : 0
  }
  const token = localStorage.getItem('auth_token')
  const res = await fetch(`${baseURL}/api/v1/obras`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', ...(token ? { Authorization: `Bearer ${token}` } : {}) },
    body: JSON.stringify(payload)
  })
  if (!res.ok) throw new Error('Create failed')
  return await res.json()
}

export async function updateObra(obra) {
  const payload = {
    titulo: obra.titulo,
    autor: obra.autor,
    tecnica: obra.tecnica || '',
    estilo: obra.estilo || '',
    anio: obra.anio || '',
    precio: Number(obra.precio),
    imagen: obra.imagen || '',
    url: obra.url || '',
    stock: obra.stock != null ? Number(obra.stock) : 0
  }
  const token = localStorage.getItem('auth_token')
  const res = await fetch(`${baseURL}/api/v1/obras/${obra.id}`, {
    method: 'PUT',
    headers: { 'Content-Type': 'application/json', ...(token ? { Authorization: `Bearer ${token}` } : {}) },
    body: JSON.stringify(payload)
  })
  if (!res.ok) throw new Error('Update failed')
  return await res.json()
}

export async function deleteObra(id) {
  const token = localStorage.getItem('auth_token')
  const res = await fetch(`${baseURL}/api/v1/obras/${id}`, { method: 'DELETE', headers: token ? { Authorization: `Bearer ${token}` } : {} })
  if (!res.ok) throw new Error('Delete failed')
}
