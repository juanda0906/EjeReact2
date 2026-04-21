import { BrowserRouter, Routes, Route } from 'react-router-dom';
import ProductList from './components/ProductList';
import ProductDetail from './components/ProductDetail';
import './App.css';

const products = [
  { id: 1, name: 'Laptop Gaming', price: 1200, description: 'Alta potencia para gaming', stock: 10 },
  { id: 2, name: 'Mouse Inalámbrico', price: 45, description: 'Ergonómico y preciso', stock: 25 },
  { id: 3, name: 'Teclado Mecánico', price: 89, description: 'Switches mecánicos RGB', stock: 15 },
  { id: 4, name: 'Monitor 24"', price: 250, description: 'Full HD 144Hz', stock: 8 },
];

function App() {
  return (
    <BrowserRouter>
      <div className="app">
        <h1 className="app-title">Catálogo de Productos</h1>
        <Routes>
          <Route path="/" element={<ProductList products={products} />} />
          <Route path="/producto/:id" element={<ProductDetail products={products} />} />
        </Routes>
      </div>
    </BrowserRouter>
  );
}

export default App;