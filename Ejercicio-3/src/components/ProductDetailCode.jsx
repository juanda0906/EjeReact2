import { useParams, useNavigate } from 'react-router-dom';
import './ProductDetailCode.css';

function ProductDetailCode({ products }) {
  const { codigo } = useParams();
  const navigate = useNavigate();
  const product = products.find(p => p.codigo === codigo);

  if (!product) {
    return (
      <div className="detail-container">
        <div className="error-card">
          <h2>Producto no encontrado</h2>
          <p>El código {codigo} no corresponde a ningún producto</p>
          <button onClick={() => navigate('/')} className="back-button">
            Volver al catálogo
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="detail-container">
      <button onClick={() => navigate('/')} className="back-button">
        ← Volver al catálogo
      </button>
      <div className="product-detail-card">
        <div className="detail-header">
          <h2>{product.nombre}</h2>
          <span className="product-badge">{product.codigo}</span>
        </div>
        <div className="detail-content">
          <div className="detail-section">
            <label>Precio:</label>
            <span className="price-large">${product.precio}</span>
          </div>
          <div className="detail-section">
            <label>Categoría:</label>
            <span>{product.categoria}</span>
          </div>
          <div className="detail-section">
            <label>Stock disponible:</label>
            <span className={product.stock > 0 ? 'in-stock' : 'out-of-stock'}>
              {product.stock} unidades
            </span>
          </div>
          <div className="detail-section">
            <label>Descripción:</label>
            <p>{product.descripcion}</p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default ProductDetailCode;