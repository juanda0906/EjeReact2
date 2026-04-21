import { Link } from 'react-router-dom';
import './ProductCatalogCode.css';

function ProductCatalogCode({ products }) {
  return (
    <div className="catalog-container">
      <h2>Nuestros Productos</h2>
      <div className="products-list">
        {products.map(product => (
          <div key={product.codigo} className="product-card">
            <div className="product-info">
              <h3>{product.nombre}</h3>
              <p className="product-codigo">Código: {product.codigo}</p>
              <p className="product-precio">${product.precio}</p>
            </div>
            <Link to={`/productos/${product.codigo}`} className="detail-link">
              Ver Detalles →
            </Link>
          </div>
        ))}
      </div>
    </div>
  );
}

export default ProductCatalogCode;