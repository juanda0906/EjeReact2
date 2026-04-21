import { BrowserRouter, Routes, Route } from 'react-router-dom';
import CompanyList from './components/CompanyList';
import CompanyDetail from './components/CompanyDetail';
import CompanyBranches from './components/CompanyBranches';
import './App.css';

// Datos simulados de empresas con sus sedes
const companies = [
  { 
    id: 1, 
    nombre: 'Tecnología Innovadora S.A.',
    nit: '900.123.456-7',
    email: 'contacto@tecnologia.com',
    telefono: '601 1234567',
    fundacion: '2010',
    sector: 'Tecnología',
    sedes: [
      { id: 1, nombre: 'Sede Principal', ciudad: 'Bogotá', direccion: 'Calle 100 # 15-20', telefono: '601 1234567', empleados: 150 },
      { id: 2, nombre: 'Centro de Desarrollo', ciudad: 'Medellín', direccion: 'Carrera 43A # 30-15', telefono: '604 2345678', empleados: 80 },
      { id: 3, nombre: 'Oficinas Administrativas', ciudad: 'Cali', direccion: 'Avenida 5N # 20-30', telefono: '602 3456789', empleados: 45 }
    ]
  },
  { 
    id: 2, 
    nombre: 'Construcciones Modernas Ltda.',
    nit: '900.987.654-3',
    email: 'info@construcciones.com',
    telefono: '601 7654321',
    fundacion: '2005',
    sector: 'Construcción',
    sedes: [
      { id: 1, nombre: 'Oficina Central', ciudad: 'Bogotá', direccion: 'Calle 26 # 69-76', telefono: '601 7654321', empleados: 200 },
      { id: 2, nombre: 'Planta de Producción', ciudad: 'Barranquilla', direccion: 'Zona Industrial KM 5', telefono: '605 8765432', empleados: 120 }
    ]
  },
  { 
    id: 3, 
    nombre: 'Salud y Bienestar Integral',
    nit: '901.456.789-0',
    email: 'atencion@salud.com',
    telefono: '601 9876543',
    fundacion: '2015',
    sector: 'Salud',
    sedes: [
      { id: 1, nombre: 'Clínica Principal', ciudad: 'Bogotá', direccion: 'Carrera 7 # 45-89', telefono: '601 9876543', empleados: 300 },
      { id: 2, nombre: 'Centro Médico Norte', ciudad: 'Bogotá', direccion: 'Calle 127 # 15-50', telefono: '601 8765432', empleados: 80 },
      { id: 3, nombre: 'Laboratorios', ciudad: 'Medellín', direccion: 'Calle 10 # 20-30', telefono: '604 7654321', empleados: 60 },
      { id: 4, nombre: 'Centro de Especialistas', ciudad: 'Cali', direccion: 'Avenida 3 # 15-40', telefono: '602 6543210', empleados: 75 }
    ]
  },
  { 
    id: 4, 
    nombre: 'Logística Express Global',
    nit: '902.345.678-1',
    email: 'operaciones@logistica.com',
    telefono: '601 5432109',
    fundacion: '2012',
    sector: 'Logística',
    sedes: [
      { id: 1, nombre: 'Centro de Distribución', ciudad: 'Bogotá', direccion: 'Calle 80 # 98-12', telefono: '601 5432109', empleados: 250 },
      { id: 2, nombre: 'Base Operativa', ciudad: 'Cartagena', direccion: 'Manga Calle 25', telefono: '605 4321098', empleados: 90 }
    ]
  }
];

function App() {
  return (
    <BrowserRouter>
      <div className="app">
        <h1 className="app-title">🏢 Sistema de Gestión de Empresas</h1>
        <Routes>
          <Route path="/" element={<CompanyList companies={companies} />} />
          <Route path="/empresas/:id" element={<CompanyDetail companies={companies} />}>
            <Route path="sedes" element={<CompanyBranches companies={companies} />} />
          </Route>
        </Routes>
      </div>
    </BrowserRouter>
  );
}

export default App;