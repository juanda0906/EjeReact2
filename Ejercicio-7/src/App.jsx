import { BrowserRouter, Routes, Route } from 'react-router-dom';
import VehicleForm from './components/VehicleForm';
import VehicleDetail from './components/VehicleDetail';
import './App.css';

// Datos simulados de vehículos
const vehicles = [
  { 
    placa: 'ABC123', 
    marca: 'Toyota', 
    modelo: 'Corolla', 
    año: 2022,
    color: 'Blanco',
    tipo: 'Sedán',
    cilindraje: '1800cc',
    combustible: 'Gasolina',
    precio: 85000000
  },
  { 
    placa: 'XYZ789', 
    marca: 'Honda', 
    modelo: 'Civic', 
    año: 2023,
    color: 'Negro',
    tipo: 'Sedán',
    cilindraje: '2000cc',
    combustible: 'Gasolina',
    precio: 92000000
  },
  { 
    placa: 'MNO456', 
    marca: 'Mazda', 
    modelo: 'CX-5', 
    año: 2021,
    color: 'Rojo',
    tipo: 'SUV',
    cilindraje: '2200cc',
    combustible: 'Diésel',
    precio: 115000000
  },
  { 
    placa: 'JKL012', 
    marca: 'Chevrolet', 
    modelo: 'Spark', 
    año: 2023,
    color: 'Azul',
    tipo: 'Hatchback',
    cilindraje: '1000cc',
    combustible: 'Gasolina',
    precio: 45000000
  },
  { 
    placa: 'DEF345', 
    marca: 'Nissan', 
    modelo: 'Sentra', 
    año: 2022,
    color: 'Gris',
    tipo: 'Sedán',
    cilindraje: '1600cc',
    combustible: 'Gasolina',
    precio: 78000000
  },
  { 
    placa: 'GHI678', 
    marca: 'Renault', 
    modelo: 'Duster', 
    año: 2023,
    color: 'Plateado',
    tipo: 'SUV',
    cilindraje: '1600cc',
    combustible: 'Gasolina',
    precio: 89000000
  },
  { 
    placa: 'PQR901', 
    marca: 'Kia', 
    modelo: 'Picanto', 
    año: 2022,
    color: 'Amarillo',
    tipo: 'Hatchback',
    cilindraje: '1200cc',
    combustible: 'Gasolina',
    precio: 52000000
  },
  { 
    placa: 'STU234', 
    marca: 'Ford', 
    modelo: 'Mustang', 
    año: 2023,
    color: 'Rojo',
    tipo: 'Deportivo',
    cilindraje: '5000cc',
    combustible: 'Gasolina',
    precio: 280000000
  }
];

function App() {
  return (
    <BrowserRouter>
      <div className="app">
        <h1 className="app-title">🚗 Sistema de Consulta de Vehículos</h1>
        <Routes>
          <Route path="/" element={<VehicleForm vehicles={vehicles} />} />
          <Route path="/vehiculos/:placa" element={<VehicleDetail vehicles={vehicles} />} />
        </Routes>
      </div>
    </BrowserRouter>
  );
}

export default App;