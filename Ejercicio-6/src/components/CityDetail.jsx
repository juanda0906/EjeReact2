import { useParams, useSearchParams, useNavigate } from 'react-router-dom';
import './CityDetail.css';

function CityDetail({ cities }) {
  const { id } = useParams();
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();
  
  // Obtener el parámetro de consulta 'modo'
  const modo = searchParams.get('modo');
  const esCompacto = modo === 'compacto';
  
  // Buscar la ciudad por ID
  const city = cities.find(c => c.id === parseInt(id));
  
  // Formatear números con separadores de miles
  const formatNumber = (num) => {
    return new Intl.NumberFormat('es-ES').format(num);
  };
  
  // Función para cambiar entre modos
  const cambiarModo = () => {
    if (esCompacto) {
      navigate(`/ciudades/${id}`);
    } else {
      navigate(`/ciudades/${id}?modo=compacto`);
    }
  };
  
  // Si no se encuentra la ciudad
  if (!city) {
    return (
      <div className="detail-container">
        <div className="error-card">
          <div className="error-icon">🏙️❌</div>
          <h2>Ciudad no encontrada</h2>
          <p>No existe una ciudad con el ID: <strong>{id}</strong></p>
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
      
      <div className="city-detail-card">
        <div className="detail-header">
          <div className="city-icon-large">🏙️</div>
          <h2>{city.nombre}</h2>
          <p className="city-country-large">{city.pais}</p>
        </div>
        
        {/* Mostrar contenido según el modo */}
        {esCompacto ? (
          // Modo compacto: solo muestra el nombre
          <div className="compact-mode">
            <div className="compact-badge">
              <span>📄 Modo Compacto Activado</span>
            </div>
            <div className="compact-info">
              <p>Mostrando solo información básica</p>
              <div className="compact-city-name">
                {city.nombre}
              </div>
            </div>
          </div>
        ) : (
          // Modo completo: muestra nombre y población
          <div className="full-mode">
            <div className="full-badge">
              <span>📊 Modo Completo Activado</span>
            </div>
            <div className="full-info">
              <div className="info-group">
                <div className="info-card">
                  <div className="info-icon">👥</div>
                  <div className="info-content">
                    <label>Población</label>
                    <span className="info-value">{formatNumber(city.poblacion)} habitantes</span>
                  </div>
                </div>
                
                <div className="info-card">
                  <div className="info-icon">📐</div>
                  <div className="info-content">
                    <label>Área</label>
                    <span className="info-value">{formatNumber(city.area)} km²</span>
                  </div>
                </div>
                
                <div className="info-card">
                  <div className="info-icon">🌡️</div>
                  <div className="info-content">
                    <label>Clima</label>
                    <span className="info-value">{city.clima}</span>
                  </div>
                </div>
                
                <div className="info-card">
                  <div className="info-icon">📍</div>
                  <div className="info-content">
                    <label>Densidad</label>
                    <span className="info-value">
                      {formatNumber(Math.round(city.poblacion / city.area))} hab/km²
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}
        
        {/* Información de parámetros */}
        <div className="params-info">
          <h3>ℹ️ Información de la URL</h3>
          <div className="params-box">
            <div className="param-item">
              <span className="param-label">Parámetro de ruta (ID):</span>
              <code className="param-value">{id}</code>
            </div>
            <div className="param-item">
              <span className="param-label">Parámetro de consulta (modo):</span>
              <code className="param-value">{modo || 'no especificado'}</code>
            </div>
            <div className="param-item">
              <span className="param-label">Modo actual:</span>
              <code className="param-value">
                {esCompacto ? 'Compacto (solo nombre)' : 'Completo (nombre + población)'}
              </code>
            </div>
          </div>
        </div>
        
        {/* Botón para cambiar modo */}
        <div className="detail-actions">
          <button onClick={cambiarModo} className="mode-button">
            {esCompacto ? '🔓 Cambiar a modo completo' : '🔒 Cambiar a modo compacto'}
          </button>
          <button onClick={() => navigate('/')} className="catalog-button">
            Ver todas las ciudades
          </button>
        </div>
      </div>
    </div>
  );
}

export default CityDetail;