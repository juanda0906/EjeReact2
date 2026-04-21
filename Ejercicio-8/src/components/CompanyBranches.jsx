import { useOutletContext } from 'react-router-dom';
import './CompanyBranches.css';

function CompanyBranches() {
  // Acceder al parámetro id definido en la ruta padre a través del contexto
  const { company } = useOutletContext();
  
  if (!company) {
    return <div className="branches-error">No se encontraron datos de la empresa</div>;
  }
  
  const formatNumber = (num) => {
    return new Intl.NumberFormat('es-CO').format(num);
  };
  
  return (
    <div className="branches-container">
      <h3 className="branches-title">
        🏢 Sedes de {company.nombre}
      </h3>
      
      <div className="branches-stats">
        <p>Total de sedes: <strong>{company.sedes.length}</strong></p>
      </div>
      
      <div className="branches-grid">
        {company.sedes.map(sede => (
          <div key={sede.id} className="branch-card">
            <div className="branch-header">
              <div className="branch-icon">📍</div>
              <h4>{sede.nombre}</h4>
            </div>
            
            <div className="branch-info">
              <div className="branch-detail">
                <span className="detail-label">Ciudad:</span>
                <span className="detail-value">{sede.ciudad}</span>
              </div>
              
              <div className="branch-detail">
                <span className="detail-label">Dirección:</span>
                <span className="detail-value">{sede.direccion}</span>
              </div>
              
              <div className="branch-detail">
                <span className="detail-label">Teléfono:</span>
                <span className="detail-value">{sede.telefono}</span>
              </div>
              
              <div className="branch-detail">
                <span className="detail-label">Empleados:</span>
                <span className="detail-value employees">{formatNumber(sede.empleados)}</span>
              </div>
            </div>
          </div>
        ))}
      </div>
      
      <div className="branches-summary">
        <h4>📊 Resumen de sedes</h4>
        <div className="summary-grid">
          <div className="summary-item">
            <label>Ciudades con sedes:</label>
            <span>{[...new Set(company.sedes.map(s => s.ciudad))].join(', ')}</span>
          </div>
          <div className="summary-item">
            <label>Total empleados:</label>
            <span>{formatNumber(company.sedes.reduce((total, s) => total + s.empleados, 0))}</span>
          </div>
        </div>
      </div>
    </div>
  );
}

export default CompanyBranches;