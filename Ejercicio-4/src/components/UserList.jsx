import { Link } from 'react-router-dom';
import './UserList.css';

function UserList({ users }) {
  return (
    <div className="user-list-container">
      <div className="user-list-card">
        <h2>Lista de Usuarios Registrados</h2>
        <p className="subtitle">Haga clic en cualquier nombre para ver detalles</p>
        
        <div className="users-grid">
          {users.map(user => (
            <div key={user.id} className="user-card">
              <div className="user-avatar">
                {user.name.charAt(0)}
              </div>
              <div className="user-info">
                <Link to={`/usuarios/${user.id}`} className="user-name-link">
                  {user.name}
                </Link>
                <p className="user-email">{user.email}</p>
                <span className={`role-badge role-${user.role.toLowerCase()}`}>
                  {user.role}
                </span>
              </div>
            </div>
          ))}
        </div>
        
        <div className="stats">
          <p>Total de usuarios: {users.length}</p>
        </div>
      </div>
    </div>
  );
}

export default UserList;