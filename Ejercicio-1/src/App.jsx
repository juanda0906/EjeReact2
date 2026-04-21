import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Menu from './components/Menu';
import './App.css';

function Home() {
  return (
    <div className="page">
      <h1>Inicio</h1>
      <p>Bienvenido a la aplicación</p>
    </div>
  );
}

function Products() {
  return (
    <div className="page">
      <h1>Productos</h1>
      <p>Lista de productos disponibles</p>
    </div>
  );
}

function About() {
  return (
    <div className="page">
      <h1>Acerca de</h1>
      <p>Información sobre la aplicación</p>
    </div>
  );
}

function App() {
  return (
    <BrowserRouter>
      <div className="app">
        <Menu />
        <main className="main-content">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/productos" element={<Products />} />
            <Route path="/acerca" element={<About />} />
          </Routes>
        </main>
      </div>
    </BrowserRouter>
  );
}

export default App;