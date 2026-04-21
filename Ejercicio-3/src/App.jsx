import { BrowserRouter, Routes, Route } from 'react-router-dom';
import ProductCatalogCode from './components/ProductCatalogCode';
import ProductDetailCode from './components/ProductDetailCode';
import './App.css';

const products = [
  { codigo: 'P001', nombre: 'Laptop Pro', precio: 1299.99, stock: 15, categoria: 'Electrónica', descripcion: 'Laptop de alta gama para profesionales' },
  { codigo: 'P002', nombre: 'Mouse Ergonómico', precio: 29.99, stock: 50, categoria: 'Accesorios', descripcion: 'Mouse con diseño ergonómico' },
  { codigo: 'P003', nombre: 'Teclado Mecánico', precio: 89.99, stock: 30, categoria: 'Accesorios', descripcion: 'Teclado con switches mecánicos' },
  { codigo: 'P004', nombre: 'Monitor 27"', precio: 299.99, stock: 10, categoria: 'Electrónica', descripcion: 'Monitor 4K UHD' },
];

function App() {
  return (
    <BrowserRouter>
      <div className="app">
        <h1 className="app-title">Catálogo de Productos</h1>
        <Routes>
          <Route path="/" element={<ProductCatalogCode products={products} />} />
          <Route path="/productos/:codigo" element={<ProductDetailCode products={products} />} />
        </Routes>
      </div>
    </BrowserRouter>
  );
}

export default App;