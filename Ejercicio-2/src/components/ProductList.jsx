import { Link } from 'react-router-dom';
import './ProductList.css';

function ProductList({ products }) {
  return (
    <div className="product-list-container">
      <h2>Nuestros Productos</h2>
      <div className="products-grid">
        {products.map(product => (
          <div key={product.id} className="product-card">
            <h3>{product.name}</h3>
            <p className="price">${product.price}</p>
            <Link to={`/producto/${product.id}`} className="view-details">
              Ver Detalles →
            </Link>
          </div>
        ))}
      </div>
    </div>
  );
}

export default ProductList;