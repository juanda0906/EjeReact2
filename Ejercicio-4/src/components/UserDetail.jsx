import { useParams, useNavigate } from 'react-router-dom';
import './UserDetail.css';

function UserDetail({ users }) {
  const { id } = useParams();
  const navigate = useNavigate();
  
  // Buscar el usuario por ID (convertir a número porque el parámetro viene como string)
  const user = users.find(u => u.id === parseInt(id));

  // Si no se encuentra el usuario
  if (!user) {
    return (
      <div className="detail-container">
        <div className="error-card">
          <div className="error-icon">⚠️</div>
          <h2>Usuario no encontrado</h2>
          <p>No existe un usuario con el ID: {id}</p>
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
      
      <div className="user-detail-card">
        <div className="detail-header">
          <div className="large-avatar">
            {user.name.charAt(0)}
          </div>
          <h2>{user.name}</h2>
          <span className={`role-badge-large role-${user.role.toLowerCase()}`}>
            {user.role}
          </span>
        </div>
        
        <div className="detail-info">
          <div className="info-section">
            <div className="info-item">
              <label>📌 ID de Usuario:</label>
              <span>{user.id}</span>
            </div>
            
            <div className="info-item">
              <label>📧 Correo Electrónico:</label>
              <span>{user.email}</span>
            </div>
            
            <div className="info-item">
              <label>📞 Teléfono:</label>
              <span>{user.phone}</span>
            </div>
            
            <div className="info-item">
              <label>👔 Rol:</label>
              <span>{user.role}</span>
            </div>
          </div>
        </div>
        
        <div className="detail-actions">
          <button onClick={() => navigate('/')} className="action-button">
            Ver todos los usuarios
          </button>
        </div>
      </div>
    </div>
  );
}

export default UserDetail;