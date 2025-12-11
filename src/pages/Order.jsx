import { useEffect, useState } from 'react'
import { useParams, Link } from 'react-router-dom'
import { getOrder } from '../api/payments.js'

function Order() {
  const { orderId } = useParams()
  const [order, setOrder] = useState(null)
  const [error, setError] = useState(null)

  useEffect(() => {
    (async () => {
      try {
        const data = await getOrder(orderId)
        setOrder(data)
      } catch (e) {
        setError('No se pudo cargar el comprobante')
      }
    })()
  }, [orderId])

  if (error) {
    return (
      <div className="container py-4">
        <h1>Comprobante</h1>
        <div className="alert alert-danger" role="alert">{error}</div>
        <Link to="/" className="btn btn-primary">Volver al inicio</Link>
      </div>
    )
  }

  if (!order) {
    return (
      <div className="container py-4">
        <h1>Comprobante</h1>
        <p>Cargando...</p>
      </div>
    )
  }

  return (
    <div className="container py-4">
      <h1 className="mb-3">Comprobante de Compra</h1>
      <p className="mb-1">Orden #{order.id}</p>
      <p className="mb-3">Fecha: {order.createdAt?.replace('T', ' ')}</p>
      <div className="table-responsive">
        <table className="table table-striped">
          <thead>
            <tr>
              <th>Obra</th>
              <th>Cantidad</th>
              <th>Precio Unitario</th>
              <th>Total Línea</th>
            </tr>
          </thead>
          <tbody>
            {(order.items || []).map((it, idx) => (
              <tr key={idx}>
                <td>{it.titulo || `Obra ${it.obraId}`}</td>
                <td>{it.quantity}</td>
                <td>${(it.unitPrice || 0).toLocaleString()}</td>
                <td>${(it.lineTotal || 0).toLocaleString()}</td>
              </tr>
            ))}
          </tbody>
          <tfoot>
            <tr>
              <td colSpan="3" className="text-end fw-bold">Total</td>
              <td className="fw-bold">${(order.total || 0).toLocaleString()}</td>
            </tr>
          </tfoot>
        </table>
      </div>
      <div className="mt-3">
        <Link to="/" className="btn btn-primary">Volver al inicio</Link>
      </div>
    </div>
  )
}

export default Order
