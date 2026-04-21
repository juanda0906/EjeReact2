import { Link } from 'react-router-dom';
import './CityList.css';

function CityList({ cities }) {
  // Formatear números con separadores de miles
  const formatNumber = (num) => {
    return new Intl.NumberFormat('es-ES').format(num);
  };

  return (
    <div className="city-list-container">
      <div className="city-list-card">
        <h2>Lista de Ciudades</h2>
        <p className="subtitle">Seleccione una ciudad para ver sus detalles</p>
        
        <div className="cities-grid">
          {cities.map(city => (
            <Link to={`/ciudades/${city.id}`} key={city.id} className="city-card-link">
              <div className="city-card">
                <div className="city-icon">🏙️</div>
                <div className="city-info">
                  <h3 className="city-name">{city.nombre}</h3>
                  <p className="city-country">{city.pais}</p>
                  <div className="city-stats">
                    <span>👥 {formatNumber(city.poblacion)} hab.</span>
                    <span>📐 {formatNumber(city.area)} km²</span>
                  </div>
                </div>
              </div>
            </Link>
          ))}
        </div>
        
        <div className="info-note">
          <p>💡 <strong>Tip:</strong> Agrega <code>?modo=compacto</code> a la URL para ver solo el nombre de la ciudad</p>
        </div>
      </div>
    </div>
  );
}

export default CityList;