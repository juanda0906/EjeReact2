import { useParams, Link } from 'react-router-dom';
import './ProductCatalog.css';

function ProductCatalog({ products }) {
  const { categoria } = useParams();
  
  const filteredProducts = categoria 
    ? products.filter(p => p.categoria === categoria)
    : products;

  const categorias = [...new Set(products.map(p => p.categoria))];

  return (
    <div className="catalog-container">
      <div className="categories-sidebar">
        <h3>Categorías</h3>
        <Link to="/" className="category-link">Todos</Link>
        {categorias.map(cat => (
          <Link 
            key={cat} 
            to={`/productos/${cat}`}
            className={`category-link ${categoria === cat ? 'active' : ''}`}
          >
            {cat.charAt(0).toUpperCase() + cat.slice(1)}
          </Link>
        ))}
      </div>
      
      <div className="products-area">
        <h2>
          {categoria 
            ? `${categoria.charAt(0).toUpperCase() + categoria.slice(1)} - ${filteredProducts.length} productos`
            : `Todos los productos - ${filteredProducts.length} productos`}
        </h2>
        <div className="products-grid">
          {filteredProducts.map(product => (
            <div key={product.id} className="product-item">
              <h3>{product.name}</h3>
              <p className="category-badge">{product.categoria}</p>
              <p className="price">${product.precio}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default ProductCatalog;