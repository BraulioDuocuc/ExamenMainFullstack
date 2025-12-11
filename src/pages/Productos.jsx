import { useState, useEffect } from 'react';
import ObraCard from '../components/ObraCard';
import { getObras } from '../api/obras.js';

function Productos() {
  const [obras, setObras] = useState([]);

  useEffect(() => {
    (async () => {
      try {
        const list = await getObras();
        setObras(Array.isArray(list) ? list : []);
      } catch (e) {
        setObras([]);
      }
    })();
  }, []);

  return (
    <div className="container py-4">
      <h1 className="text-center mb-4">Catálogo de Obras</h1>
      <div className="galeria">
        {obras.map(obra => (
          <ObraCard key={obra.id} obra={obra} />
        ))}
      </div>
    </div>
  );
}

export default Productos;
