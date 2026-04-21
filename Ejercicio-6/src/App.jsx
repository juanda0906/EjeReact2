import { BrowserRouter, Routes, Route } from 'react-router-dom';
import CityList from './components/CityList';
import CityDetail from './components/CityDetail';
import './App.css';

// Datos simulados de ciudades
const cities = [
  { id: 1, nombre: 'Bogotá', pais: 'Colombia', poblacion: 7181000, area: 1775, clima: 'Templado' },
  { id: 2, nombre: 'Medellín', pais: 'Colombia', poblacion: 2461000, area: 380, clima: 'Primaveral' },
  { id: 3, nombre: 'Cali', pais: 'Colombia', poblacion: 2204000, area: 560, clima: 'Cálido' },
  { id: 4, nombre: 'Barranquilla', pais: 'Colombia', poblacion: 1206000, area: 154, clima: 'Cálido' },
  { id: 5, nombre: 'Cartagena', pais: 'Colombia', poblacion: 914000, area: 607, clima: 'Cálido' },
  { id: 6, nombre: 'Buenos Aires', pais: 'Argentina', poblacion: 3075000, area: 203, clima: 'Templado' },
  { id: 7, nombre: 'Santiago', pais: 'Chile', poblacion: 6320000, area: 641, clima: 'Mediterráneo' },
  { id: 8, nombre: 'Lima', pais: 'Perú', poblacion: 8970000, area: 2672, clima: 'Árido' },
  { id: 9, nombre: 'Quito', pais: 'Ecuador', poblacion: 1765000, area: 324, clima: 'Templado' },
  { id: 10, nombre: 'La Paz', pais: 'Bolivia', poblacion: 764000, area: 472, clima: 'Frío' },
];

function App() {
  return (
    <BrowserRouter>
      <div className="app">
        <h1 className="app-title">🌍 Sistema de Visualización de Ciudades</h1>
        <Routes>
          <Route path="/" element={<CityList cities={cities} />} />
          <Route path="/ciudades/:id" element={<CityDetail cities={cities} />} />
        </Routes>
      </div>
    </BrowserRouter>
  );
}

export default App;