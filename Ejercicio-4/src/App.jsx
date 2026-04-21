import { BrowserRouter, Routes, Route } from 'react-router-dom';
import UserList from './components/UserList';
import UserDetail from './components/UserDetail';
import './App.css';

// Datos simulados de usuarios
const users = [
  { id: 1, name: 'Ana García', email: 'ana.garcia@email.com', phone: '555-0101', role: 'Administrador' },
  { id: 2, name: 'Carlos López', email: 'carlos.lopez@email.com', phone: '555-0102', role: 'Usuario' },
  { id: 3, name: 'María Rodríguez', email: 'maria.rodriguez@email.com', phone: '555-0103', role: 'Usuario' },
  { id: 4, name: 'Juan Martínez', email: 'juan.martinez@email.com', phone: '555-0104', role: 'Moderador' },
  { id: 5, name: 'Laura Fernández', email: 'laura.fernandez@email.com', phone: '555-0105', role: 'Usuario' },
];

function App() {
  return (
    <BrowserRouter>
      <div className="app">
        <h1 className="app-title">📋 Sistema de Gestión de Usuarios</h1>
        <Routes>
          <Route path="/" element={<UserList users={users} />} />
          <Route path="/usuarios/:id" element={<UserDetail users={users} />} />
        </Routes>
      </div>
    </BrowserRouter>
  );
}

export default App;