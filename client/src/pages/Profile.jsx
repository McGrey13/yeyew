import { useAuth } from '../context/AuthContext';
import './Profile.css';

const Profile = () => {
  const { user } = useAuth();

  if (!user) {
    return <div>Loading...</div>;
  }

  return (
    <div className="profile-page">
      <div className="profile-card">
        <h1>Profile</h1>
        <div className="profile-info">
          <div className="profile-avatar">
            {user.avatar ? (
              <img src={user.avatar} alt={user.displayName} />
            ) : (
              <div className="avatar-placeholder">
                {user.displayName.charAt(0).toUpperCase()}
              </div>
            )}
          </div>
          <div className="profile-details">
            <div className="detail-item">
              <label>Display Name:</label>
              <span>{user.displayName}</span>
            </div>
            {user.username && (
              <div className="detail-item">
                <label>Username:</label>
                <span>{user.username}</span>
              </div>
            )}
            <div className="detail-item">
              <label>Email:</label>
              <span>{user.email}</span>
            </div>
            <div className="detail-item">
              <label>Authentication:</label>
              <span className="auth-badge">
                {user.authProvider === 'google' ? '🔵 Google' : '📧 Local'}
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Profile;

