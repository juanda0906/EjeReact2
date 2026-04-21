import { Link } from 'react-router-dom';
import './CompanyList.css';

function CompanyList({ companies }) {
  return (
    <div className="company-list-container">
      <div className="company-list-card">
        <h2>Empresas Registradas</h2>
        <p className="subtitle">Seleccione una empresa para ver sus detalles y sedes</p>
        
        <div className="companies-grid">
          {companies.map(company => (
            <Link to={`/empresas/${company.id}`} key={company.id} className="company-card-link">
              <div className="company-card">
                <div className="company-icon">🏢</div>
                <div className="company-info">
                  <h3 className="company-name">{company.nombre}</h3>
                  <p className="company-sector">{company.sector}</p>
                  <div className="company-stats">
                    <span>📋 NIT: {company.nit}</span>
                    <span>📍 {company.sedes.length} sedes</span>
                  </div>
                </div>
                <div className="arrow-icon">→</div>
              </div>
            </Link>
          ))}
        </div>
        
        <div className="stats-info">
          <p>📊 Total de empresas: {companies.length}</p>
          <p>🏢 Total de sedes: {companies.reduce((total, company) => total + company.sedes.length, 0)}</p>
        </div>
      </div>
    </div>
  );
}

export default CompanyList;