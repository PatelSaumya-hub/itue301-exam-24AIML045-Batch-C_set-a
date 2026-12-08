import { useState } from 'react';
import { Navigate, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

export default function LoginPage() {
  const { token, login } = useAuth();
  const navigate = useNavigate();

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  if (token) {
    return <Navigate to="/my-parcels" replace />;
  }

  const handleSubmit = (e) => {
    e.preventDefault();
    setError('');
    if (!email.trim() || !password.trim()) {
      setError('Email and password are required.');
      return;
    }
    // Step 2 placeholder login until Step 5 wires /api/v1/auth/login
    login(
      { name: email.split('@')[0], email: email.trim(), role: 'customer' },
      'demo-token'
    );
    navigate('/my-parcels');
  };

  return (
    <section className="page-card auth-card">
      <h1>Sign in to SwiftParcel</h1>
      <form onSubmit={handleSubmit} className="form-stack">
        <label>
          Email
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="customer@example.com"
            required
          />
        </label>

        <label>
          Password
          <input
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder="••••••••"
            required
          />
        </label>

        {error && <p className="error-text">{error}</p>}

        <button type="submit" className="btn-primary">
          Login
        </button>
      </form>
    </section>
  );
}
