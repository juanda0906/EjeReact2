import { useParams, Link, Outlet, useLocation, useNavigate } from 'react-router-dom';
import './CompanyDetail.css';

function CompanyDetail({ companies }) {
  const { id } = useParams();
  const location = useLocation();
  const navigate = useNavigate();
  
  const company = companies.find(c => c.id === parseInt(id));
  const showBranches = location.pathname.includes('/sedes');

  if (!company) {
    return (
      <div className="detail-container">
        <div className="error-card">
          <div className="error-icon">🏢❌</div>
          <h2>Empresa no encontrada</h2>
          <p>No existe una empresa con el ID: <strong>{id}</strong></p>
          <button onClick={() => navigate('/')} className="back-button">
            ← Volver al listado
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="detail-container">
      <button onClick={() => navigate('/')} className="back-button">
        ← Volver al listado
      </button>
      
      <div className="company-detail-card">
        <div className="detail-header">
          <div className="company-icon-large">🏢</div>
          <h2>{company.nombre}</h2>
          <p className="company-nit">NIT: {company.nit}</p>
        </div>
        
        <div className="detail-content">
          <div className="info-section">
            <div className="info-grid">
              <div className="info-item">
                <label>📧 Correo:</label>
                <span>{company.email}</span>
              </div>
              <div className="info-item">
                <label>📞 Teléfono:</label>
                <span>{company.telefono}</span>
              </div>
              <div className="info-item">
                <label>📅 Año de fundación:</label>
                <span>{company.fundacion}</span>
              </div>
              <div className="info-item">
                <label>🏭 Sector:</label>
                <span className="sector-badge">{company.sector}</span>
              </div>
              <div className="info-item">
                <label>📍 Total de sedes:</label>
                <span>{company.sedes.length} sedes</span>
              </div>
            </div>
          </div>
          
          <div className="navigation-links">
            <Link 
              to={`/empresas/${company.id}`} 
              className={`nav-link-detail ${!showBranches ? 'active' : ''}`}
            >
              📋 Información General
            </Link>
            <Link 
              to={`/empresas/${company.id}/sedes`} 
              className={`nav-link-detail ${showBranches ? 'active' : ''}`}
            >
              🏢 Ver Sedes ({company.sedes.length})
            </Link>
          </div>
          
          {/* Componente hijo para las sedes */}
          <Outlet context={{ company }} />
          
          {!showBranches && (
            <div className="welcome-message">
              <p>Seleccione "Ver Sedes" para ver todas las ubicaciones de {company.nombre}</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default CompanyDetail;