import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import './Navbar.css';

const Navbar = () => {
  const { user, logout, isOnline } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  return (
    <nav className="navbar">
      <div className="navbar-container">
        <div className="navbar-left">
          <Link to="/" className="navbar-brand">
            <span className="brand-text">Sports PWA</span>
          </Link>
        </div>
        
        <div className="navbar-center">
          {user && (
            <div className="nav-menu">
              <Link to="/tasks" className="nav-link">
                <span>Tasks</span>
              </Link>
              <Link to="/profile" className="nav-link">
                <span>Profile</span>
              </Link>
            </div>
          )}
        </div>
        
        <div className="navbar-right">
          <div className="status-indicator-wrapper">
            {isOnline ? (
              <span className="online-indicator">
                <span className="status-dot"></span>
                <span>Online</span>
              </span>
            ) : (
              <span className="offline-indicator">
                <span className="status-dot offline"></span>
                <span>Offline</span>
              </span>
            )}
          </div>
          
          {user ? (
            <div className="user-section">
              <div className="user-info">
                <span className="user-avatar">{user.displayName.charAt(0).toUpperCase()}</span>
                <span className="user-name">{user.displayName}</span>
              </div>
              <button onClick={handleLogout} className="logout-btn">
                <span>Logout</span>
              </button>
            </div>
          ) : (
            <div className="auth-links">
              <Link to="/login" className="auth-link login-link">Login</Link>
              <Link to="/register" className="auth-link register-link">Register</Link>
            </div>
          )}
        </div>
      </div>
      <div className="navbar-accent"></div>
    </nav>
  );
};

export default Navbar;

