import { useParams, useNavigate } from 'react-router-dom';
import './ProductDetail.css';

function ProductDetail({ products }) {
  const { codigo } = useParams();
  const navigate = useNavigate();
  
  // Buscar el producto por código
  const product = products.find(p => p.codigo === codigo);

  // Si no se encuentra el producto
  if (!product) {
    return (
      <div className="detail-container">
        <div className="error-card">
          <div className="error-icon">🔍</div>
          <h2>Producto no encontrado</h2>
          <p>No existe un producto con el código: <strong>{codigo}</strong></p>
          <button onClick={() => navigate('/')} className="back-button">
            ← Volver al catálogo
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
          <div className="product-code-large">
            Código: {product.codigo}
          </div>
          <h2>{product.nombre}</h2>
          <div className="category-tag">{product.categoria}</div>
        </div>
        
        <div className="detail-content">
          <div className="price-section">
            <span className="price-label">Precio:</span>
            <span className="price-value">${product.precio.toFixed(2)}</span>
          </div>
          
          <div className="info-section">
            <div className="info-row">
              <span className="info-label">📦 Stock disponible:</span>
              <span className={`stock-value ${product.stock > 0 ? 'in-stock' : 'out-of-stock'}`}>
                {product.stock > 0 ? `${product.stock} unidades` : 'Agotado'}
              </span>
            </div>
            
            <div className="info-row">
              <span className="info-label">🏷️ Marca:</span>
              <span className="info-value">{product.marca}</span>
            </div>
            
            <div className="info-row">
              <span className="info-label">⭐ Calificación:</span>
              <span className="info-value">
                {'★'.repeat(Math.floor(product.rating))}
                {'☆'.repeat(5 - Math.floor(product.rating))}
                <span className="rating-number"> ({product.rating}/5)</span>
              </span>
            </div>
          </div>
          
          <div className="description-section">
            <h3>Descripción del producto</h3>
            <p>{product.descripcion}</p>
          </div>
        </div>
        
        <div className="detail-actions">
          <button className="buy-button">
            🛒 Comprar ahora
          </button>
          <button onClick={() => navigate('/')} className="catalog-button">
            Ver más productos
          </button>
        </div>
      </div>
    </div>
  );
}

export default ProductDetail;