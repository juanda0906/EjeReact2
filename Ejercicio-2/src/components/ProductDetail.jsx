import { useParams, useNavigate } from 'react-router-dom';
import './ProductDetail.css';

function ProductDetail({ products }) {
  const { id } = useParams();
  const navigate = useNavigate();
  const product = products.find(p => p.id === parseInt(id));

  if (!product) {
    return (
      <div className="detail-container">
        <h2>Producto no encontrado</h2>
        <button onClick={() => navigate('/')} className="back-button">
          Volver al catálogo
        </button>
      </div>
    );
  }

  return (
    <div className="detail-container">
      <button onClick={() => navigate('/')} className="back-button">
        ← Volver
      </button>
      <div className="product-detail-card">
        <h2>{product.name}</h2>
        <div className="detail-info">
          <p><strong>Precio:</strong> ${product.price}</p>
          <p><strong>Descripción:</strong> {product.description}</p>
          <p><strong>Stock disponible:</strong> {product.stock} unidades</p>
        </div>
      </div>
    </div>
  );
}

export default ProductDetail;