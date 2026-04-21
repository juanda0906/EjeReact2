import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import './VehicleForm.css';

function VehicleForm({ vehicles }) {
  const [selectedPlate, setSelectedPlate] = useState('');
  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();
    if (selectedPlate) {
      // Navegación programática a la ruta con la placa seleccionada
      navigate(`/vehiculos/${selectedPlate}`);
    }
  };

  const handleConsultAnother = () => {
    setSelectedPlate('');
  };

  return (
    <div className="form-container">
      <div className="form-card">
        <div className="form-header">
          <div className="car-icon">🚘</div>
          <h2>Consulta de Vehículos</h2>
          <p>Seleccione una placa para ver los detalles del vehículo</p>
        </div>

        <form onSubmit={handleSubmit} className="vehicle-form">
          <div className="form-group">
            <label htmlFor="placa">Seleccione la placa del vehículo:</label>
            <select
              id="placa"
              value={selectedPlate}
              onChange={(e) => setSelectedPlate(e.target.value)}
              className="plate-select"
              required
            >
              <option value="">-- Seleccione una placa --</option>
              {vehicles.map(vehicle => (
                <option key={vehicle.placa} value={vehicle.placa}>
                  {vehicle.placa} - {vehicle.marca} {vehicle.modelo} ({vehicle.año})
                </option>
              ))}
            </select>
          </div>

          <button type="submit" className="consult-button" disabled={!selectedPlate}>
            🔍 Consultar Vehículo
          </button>
        </form>

        <div className="info-section">
          <h3>📋 Vehículos disponibles:</h3>
          <div className="plates-list">
            {vehicles.map(vehicle => (
              <div key={vehicle.placa} className="plate-badge">
                {vehicle.placa}
              </div>
            ))}
          </div>
          <p className="total-vehicles">Total: {vehicles.length} vehículos registrados</p>
        </div>
      </div>
    </div>
  );
}

export default VehicleForm;