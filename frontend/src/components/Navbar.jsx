import { useAuth } from '../context/AuthContext';

export default function Navbar({ search, onSearchChange, onNewTask }) {
  const { user, logout } = useAuth();

  return (
    <header className="navbar">
      <div className="navbar-left">
        <span className="navbar-logo">TaskFlow</span>
      </div>
      <div className="navbar-center">
        <input
          type="text"
          className="search-input"
          placeholder="Search tasks..."
          value={search}
          onChange={(e) => onSearchChange(e.target.value)}
        />
      </div>
      <div className="navbar-right">
        <button className="btn-primary btn-small" onClick={onNewTask}>
          + New Task
        </button>
        <span className="navbar-user">Hi, {user?.name?.split(' ')[0]}</span>
        <button className="btn-ghost" onClick={logout}>
          Logout
        </button>
      </div>
    </header>
  );
}
