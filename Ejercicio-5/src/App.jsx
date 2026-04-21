import { BrowserRouter, Routes, Route } from 'react-router-dom';
import ProductList from './components/ProductList';
import ProductDetail from './components/ProductDetail';
import './App.css';

// Datos simulados de productos con códigos
const products = [
  { 
    codigo: 'P001', 
    nombre: 'Laptop Gaming Pro', 
    precio: 1299.99, 
    stock: 15, 
    categoria: 'Electrónica',
    descripcion: 'Laptop de alta gama con procesador Intel i7, 16GB RAM, 512GB SSD, tarjeta gráfica NVIDIA RTX 3060',
    marca: 'TechPro',
    rating: 4.8
  },
  { 
    codigo: 'P002', 
    nombre: 'Mouse Inalámbrico', 
    precio: 29.99, 
    stock: 50, 
    categoria: 'Accesorios',
    descripcion: 'Mouse ergonómico con conexión Bluetooth, 3 niveles de DPI, batería de larga duración',
    marca: 'LogiTech',
    rating: 4.5
  },
  { 
    codigo: 'P003', 
    nombre: 'Teclado Mecánico RGB', 
    precio: 89.99, 
    stock: 30, 
    categoria: 'Accesorios',
    descripcion: 'Teclado mecánico con switches azules, iluminación RGB personalizable, anti-ghosting',
    marca: 'MechKeys',
    rating: 4.7
  },
  { 
    codigo: 'P004', 
    nombre: 'Monitor 27" 4K', 
    precio: 349.99, 
    stock: 10, 
    categoria: 'Electrónica',
    descripcion: 'Monitor 4K UHD, 144Hz refresh rate, 1ms respuesta, HDR10, pantalla IPS',
    marca: 'Samsung',
    rating: 4.9
  },
  { 
    codigo: 'P005', 
    nombre: 'Auriculares Gaming', 
    precio: 59.99, 
    stock: 25, 
    categoria: 'Audio',
    descripcion: 'Auriculares con sonido surround 7.1, micrófono retráctil, compatible con múltiples plataformas',
    marca: 'Razer',
    rating: 4.6
  },
  { 
    codigo: 'P006', 
    nombre: 'Webcam HD', 
    precio: 45.99, 
    stock: 20, 
    categoria: 'Accesorios',
    descripcion: 'Cámara web 1080p, enfoque automático, micrófono integrado, compatible con Zoom/Teams',
    marca: 'LogiTech',
    rating: 4.4
  }
];

function App() {
  return (
    <BrowserRouter>
      <div className="app">
        <h1 className="app-title">🛍️ Catálogo de Productos</h1>
        <Routes>
          <Route path="/" element={<ProductList products={products} />} />
          <Route path="/productos/:codigo" element={<ProductDetail products={products} />} />
        </Routes>
      </div>
    </BrowserRouter>
  );
}

export default App;