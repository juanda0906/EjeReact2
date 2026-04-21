import { Link } from 'react-router-dom';
import './ProductList.css';

function ProductList({ products }) {
  return (
    <div className="product-list-container">
      <div className="product-list-card">
        <h2>Nuestros Productos</h2>
        <p className="subtitle">Haga clic en cualquier producto para ver detalles completos</p>
        
        <div className="products-grid">
          {products.map(product => (
            <div key={product.codigo} className="product-card">
              <div className="product-badge">{product.codigo}</div>
              <div className="product-content">
                <h3 className="product-name">{product.nombre}</h3>
                <p className="product-category">{product.categoria}</p>
                <div className="product-price">${product.precio.toFixed(2)}</div>
                <div className="product-rating">
                  {'★'.repeat(Math.floor(product.rating))}
                  {'☆'.repeat(5 - Math.floor(product.rating))}
                  <span className="rating-value">({product.rating})</span>
                </div>
                <Link to={`/productos/${product.codigo}`} className="detail-link">
                  Ver Detalles →
                </Link>
              </div>
            </div>
          ))}
        </div>
        
        <div className="stats">
          <p>📦 Total de productos: {products.length}</p>
          <p>🏷️ Categorías disponibles: {[...new Set(products.map(p => p.categoria))].join(', ')}</p>
        </div>
      </div>
    </div>
  );
}

export default ProductList;