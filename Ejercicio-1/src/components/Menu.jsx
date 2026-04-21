import { Link, useLocation } from 'react-router-dom';
import './Menu.css';

function Menu() {
  const location = useLocation();

  return (
    <nav className="navbar">
      <div className="nav-container">
        <h2 className="logo">MiApp</h2>
        <ul className="nav-menu">
          <li className="nav-item">
            <Link 
              to="/" 
              className={`nav-link ${location.pathname === '/' ? 'active' : ''}`}
            >
              Inicio
            </Link>
          </li>
          <li className="nav-item">
            <Link 
              to="/productos" 
              className={`nav-link ${location.pathname === '/productos' ? 'active' : ''}`}
            >
              Productos
            </Link>
          </li>
          <li className="nav-item">
            <Link 
              to="/acerca" 
              className={`nav-link ${location.pathname === '/acerca' ? 'active' : ''}`}
            >
              Acerca
            </Link>
          </li>
        </ul>
      </div>
    </nav>
  );
}

export default Menu;