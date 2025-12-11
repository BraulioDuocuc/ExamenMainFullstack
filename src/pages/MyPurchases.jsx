import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { getOrdersByUser } from '../api/payments.js'

function MyPurchases({ user }) {
  const [orders, setOrders] = useState([])
  const [error, setError] = useState(null)

  useEffect(() => {
    if (!user?.email) return
    ;(async () => {
      try {
        const data = await getOrdersByUser(user.email)
        setOrders(data)
      } catch (e) {
        setError('No se pudo cargar tus compras')
      }
    })()
  }, [user?.email])

  if (error) {
    return (
      <div className="container py-4">
        <h1>Mis Compras</h1>
        <div className="alert alert-danger" role="alert">{error}</div>
        <Link to="/" className="btn btn-primary">Volver al inicio</Link>
      </div>
    )
  }

  if (orders.length === 0) {
    return (
      <div className="container py-4">
        <h1>Mis Compras</h1>
        <p>No tienes compras registradas</p>
        <Link to="/productos" className="btn btn-primary">Ver catálogo</Link>
      </div>
    )
  }

  return (
    <div className="container py-4">
      <h1>Mis Compras</h1>
      <div className="row g-4">
        {orders.map((order) => (
          <div className="col-md-6" key={order.id}>
            <div className="card bg-dark text-light">
              <div className="card-body">
                <h5 className="card-title">Orden #{order.id}</h5>
                <p className="card-text">Fecha: {order.createdAt?.replace('T', ' ')}</p>
                <p className="card-text">Total: ${(order.total || 0).toLocaleString()}</p>
                <Link to={`/orden/${order.id}`} className="btn btn-primary">Ver detalle</Link>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}

export default MyPurchases

