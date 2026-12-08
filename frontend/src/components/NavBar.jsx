import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

export default function NavBar() {
  const { customer, token, role, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  return (
    <header className="navbar">
      <div className="navbar-inner">
        <Link to={token ? '/my-parcels' : '/'} className="navbar-brand">
          SwiftParcel
        </Link>

        <nav className="navbar-links">
          {token ? (
            <>
              <Link to="/book">Book Parcel</Link>
              <Link to="/my-parcels">My Parcels</Link>
              {role === 'agent' && <Link to="/agent">Agent Panel</Link>}
              <span className="navbar-user">
                {customer?.name || customer?.email} ({role})
              </span>
              <button type="button" className="btn-secondary" onClick={handleLogout}>
                Logout
              </button>
            </>
          ) : (
            <Link to="/">Login</Link>
          )}
        </nav>
      </div>
    </header>
  );
}
