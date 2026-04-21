import { useParams, useNavigate } from 'react-router-dom';
import './UserDetail.css';

function UserDetail({ users }) {
  const { id } = useParams();
  const navigate = useNavigate();
  const user = users.find(u => u.id === parseInt(id));

  if (!user) {
    return (
      <div className="detail-container">
        <div className="error-card">
          <h2>Usuario no encontrado</h2>
          <button onClick={() => navigate('/')} className="back-button">
            Volver al listado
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
        <div className="user-header">
          <div className="user-avatar">
            {user.name.charAt(0)}
          </div>
          <h2>{user.name}</h2>
        </div>
        <div className="user-info">
          <div className="info-group">
            <label>ID de Usuario:</label>
            <span>{user.id}</span>
          </div>
          <div className="info-group">
            <label>Correo Electrónico:</label>
            <span>{user.email}</span>
          </div>
          <div className="info-group">
            <label>Teléfono:</label>
            <span>{user.phone}</span>
          </div>
          <div className="info-group">
            <label>Rol:</label>
            <span className={`role-badge role-${user.role.toLowerCase()}`}>{user.role}</span>
          </div>
        </div>
      </div>
    </div>
  );
}

export default UserDetail;