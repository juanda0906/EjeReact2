import { Link } from 'react-router-dom';
import './UserList.css';

function UserList({ users }) {
  return (
    <div className="user-list-container">
      <h2>Lista de Usuarios</h2>
      <div className="users-table">
        <div className="table-header">
          <div>ID</div>
          <div>Nombre</div>
          <div>Email</div>
          <div>Rol</div>
          <div>Acciones</div>
        </div>
        {users.map(user => (
          <div key={user.id} className="table-row">
            <div>{user.id}</div>
            <div className="user-name">{user.name}</div>
            <div>{user.email}</div>
            <div><span className={`role-badge role-${user.role.toLowerCase()}`}>{user.role}</span></div>
            <div>
              <Link to={`/usuarios/${user.id}`} className="view-link">
                Ver Detalles
              </Link>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default UserList;