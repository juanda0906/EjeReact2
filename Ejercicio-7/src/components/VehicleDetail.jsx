import { useParams, useNavigate } from 'react-router-dom';
import './VehicleDetail.css';

function VehicleDetail({ vehicles }) {
  const { placa } = useParams();
  const navigate = useNavigate();
  
  // Buscar el vehículo por placa
  const vehicle = vehicles.find(v => v.placa === placa);
  
  // Formatear números con separadores de miles
  const formatPrice = (price) => {
    return new Intl.NumberFormat('es-CO', {
      style: 'currency',
      currency: 'COP',
      minimumFractionDigits: 0,
      maximumFractionDigits: 0
    }).format(price);
  };
  
  // Si no se encuentra el vehículo
  if (!vehicle) {
    return (
      <div className="detail-container">
        <div className="error-card">
          <div className="error-icon">🚗❌</div>
          <h2>Vehículo no encontrado</h2>
          <p>No existe un vehículo con la placa: <strong>{placa}</strong></p>
          <button onClick={() => navigate('/')} className="back-button">
            ← Volver al formulario
          </button>
        </div>
      </div>
    );
  }
  
  return (
    <div className="detail-container">
      <button onClick={() => navigate('/')} className="back-button">
        ← Volver al formulario
      </button>
      
      <div className="vehicle-detail-card">
        <div className="detail-header">
          <div className="plate-large">
            <span className="plate-label">PLACA</span>
            <span className="plate-number">{vehicle.placa}</span>
          </div>
        </div>
        
        <div className="detail-content">
          <div className="vehicle-title">
            <h2>{vehicle.marca} {vehicle.modelo}</h2>
            <span className="year-badge">{vehicle.año}</span>
          </div>
          
          <div className="info-grid">
            <div className="info-item">
              <div className="info-icon">🏭</div>
              <div className="info-text">
                <label>Marca</label>
                <span>{vehicle.marca}</span>
              </div>
            </div>
            
            <div className="info-item">
              <div className="info-icon">🚙</div>
              <div className="info-text">
                <label>Modelo</label>
                <span>{vehicle.modelo}</span>
              </div>
            </div>
            
            <div className="info-item">
              <div className="info-icon">📅</div>
              <div className="info-text">
                <label>Año</label>
                <span>{vehicle.año}</span>
              </div>
            </div>
            
            <div className="info-item">
              <div className="info-icon">🎨</div>
              <div className="info-text">
                <label>Color</label>
                <span>{vehicle.color}</span>
              </div>
            </div>
            
            <div className="info-item">
              <div className="info-icon">🚗</div>
              <div className="info-text">
                <label>Tipo</label>
                <span>{vehicle.tipo}</span>
              </div>
            </div>
            
            <div className="info-item">
              <div className="info-icon">⚙️</div>
              <div className="info-text">
                <label>Cilindraje</label>
                <span>{vehicle.cilindraje}</span>
              </div>
            </div>
            
            <div className="info-item">
              <div className="info-icon">⛽</div>
              <div className="info-text">
                <label>Combustible</label>
                <span>{vehicle.combustible}</span>
              </div>
            </div>
            
            <div className="info-item price-item">
              <div className="info-icon">💰</div>
              <div className="info-text">
                <label>Precio</label>
                <span className="price">{formatPrice(vehicle.precio)}</span>
              </div>
            </div>
          </div>
        </div>
        
        <div className="detail-actions">
          <button onClick={() => navigate('/')} className="new-consult-button">
            🔍 Nueva consulta
          </button>
          <button onClick={() => window.location.href = '/'} className="home-button">
            🏠 Inicio
          </button>
        </div>
      </div>
    </div>
  );
}

export default VehicleDetail;