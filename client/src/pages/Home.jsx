import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import './Home.css';

const Home = () => {
  const { user } = useAuth();

  return (
    <div className="home">
      <div className="home-container">
        <div className="hero-section">
          <div className="hero-content">
            <h1>Sports Task Manager</h1>
            <p className="subtitle">Manage your sports activities, training sessions, and goals all in one place</p>
            
            {user ? (
              <div className="hero-actions">
                <Link to="/tasks" className="btn btn-primary">
                  Go to Tasks
                </Link>
              </div>
            ) : (
              <div className="hero-actions">
                <Link to="/register" className="btn btn-primary">
                  Get Started
                </Link>
                <Link to="/login" className="btn btn-secondary">
                  Login
                </Link>
              </div>
            )}
          </div>
          
          <div className="hero-visual">
            <div className="floating-card card-1">
              <h4>PWA Ready</h4>
            </div>
            <div className="floating-card card-2">
              <h4>Real-Time</h4>
            </div>
            <div className="floating-card card-3">
              <h4>Secure</h4>
            </div>
          </div>
        </div>

        <div className="features-section">
          <div className="features-header">
            <h2>Why Choose Us</h2>
            <p>Everything you need to manage your sports tasks</p>
          </div>
          
          <div className="features-grid">
            <div className="feature-card feature-large">
              <h3>Progressive Web App</h3>
              <p>Install and use offline with full PWA capabilities. Works seamlessly across all devices.</p>
            </div>
            
            <div className="feature-card">
              <h3>Secure Authentication</h3>
              <p>Login with email/password or Google OAuth</p>
            </div>
            
            <div className="feature-card">
              <h3>Real-Time Updates</h3>
              <p>Stay synchronized across all your devices</p>
            </div>
            
            <div className="feature-card feature-tall">
              <h3>Task Management</h3>
              <p>Organize training, matches, and equipment tasks with ease</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Home;

