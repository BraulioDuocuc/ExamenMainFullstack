import { useCart } from '../context/CartContext';
import { useEffect, useState } from 'react';
import { getObra } from '../api/obras.js';

function ObraCard({ obra }) {
  const { cartItems, addToCart } = useCart();
  const isInCart = cartItems.some(item => item.id === obra.id);
  const [currentStock, setCurrentStock] = useState(typeof obra.stock === 'number' ? obra.stock : undefined);
  const isOutOfStock = typeof currentStock === 'number' && currentStock <= 0;

  useEffect(() => {
    let timer;
    if (obra?.id) {
      const refresh = async () => {
        try {
          const fresh = await getObra(obra.id);
          if (typeof fresh.stock === 'number') setCurrentStock(fresh.stock);
        } catch {}
      };
      refresh();
      timer = setInterval(refresh, 10000);
    }
    return () => { if (timer) clearInterval(timer); };
  }, [obra?.id]);

  const handleAddToCart = (e) => {
    e.preventDefault();
    addToCart(obra);
  };

  return (
    <div className="obra">
      <div>
        <a href={obra.url} target="_blank" rel="noopener noreferrer" aria-label={`Ver obra completa: ${obra.titulo}`}>
          <img src={obra.imagen} alt={obra.titulo} />
        </a>
        <div className="texto-obra">
          <h5 className="card-title">{obra.titulo}</h5>
          <p className="card-text">{obra.autor} — {obra.tecnica} · {obra.estilo}, {obra.anio}</p>
          <p className="fw-bold">${obra.precio.toLocaleString()}</p>
          <div className="d-flex align-items-center gap-2">
            <button 
              className={`btn ${isOutOfStock ? 'btn-secondary' : (isInCart ? 'btn-success' : 'btn-primary')}`} 
              onClick={handleAddToCart}
              disabled={isOutOfStock}
            >
              {isInCart ? 'En el carrito' : 'Agregar al carrito'}
            </button>
            {typeof currentStock === 'number' && (
              <span className="text-white">{currentStock > 0 ? `Stock: ${currentStock}` : 'Sin stock'}</span>
            )}
            {obra?.id && (
              <button className="btn btn-outline-light btn-sm" onClick={async () => {
                try {
                  const fresh = await getObra(obra.id);
                  if (typeof fresh.stock === 'number') setCurrentStock(fresh.stock);
                } catch {}
              }}>Actualizar</button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

export default ObraCard;
