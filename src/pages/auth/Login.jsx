import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import api from '../../services/api';
import { useAuth } from '../../context/AuthContext';
import { useToast } from '../../context/ToastContext';
import { getErrorMessage } from '../../utils/getErrorMessage';
import LoadingSpinner from '../../components/LoadingSpinner';
import '../../styles/auth.css';

const Login = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const { login } = useAuth();
  const toast = useToast();
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    try {
      const { data } = await api.post('/api/auth/login', { email, password });
      login(data.token, data.user);
      toast.success(`Welcome back, ${data.user.name}!`);
      navigate('/projects');
    } catch (err) {
      const msg = getErrorMessage(err, 'Login failed. Please check your credentials.');
      setError(msg);
      toast.error(msg);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="auth-page">
        <LoadingSpinner message="Signing in..." />
      </div>
    );
  }

  return (
    <div className="auth-page">
      <aside className="auth-hero">
        <div className="auth-hero-content">
          <span className="badge badge-hero">Enterprise Security</span>
          <h1>Vulnerability intelligence, refined.</h1>
          <p>
            SVRAS helps teams scan dependencies, quantify risk, and act on CVE data
            with clarity built for modern engineering organizations.
          </p>
          <ul className="auth-hero-features">
            <li>NVD-powered vulnerability scanning</li>
            <li>Risk dashboards & PDF reporting</li>
            <li>Role-based access & audit trails</li>
          </ul>
        </div>
      </aside>

      <div className="auth-panel">
        <div className="auth-card">
          <h2 className="auth-title">Sign in</h2>
          <p className="auth-subtitle">Access your security workspace</p>

          {error && <div className="alert alert-error">{error}</div>}

          <form onSubmit={handleSubmit} className="auth-form form-stack">
            <div className="form-group">
              <label className="form-label" htmlFor="email">Email</label>
              <input
                id="email"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                className="form-input"
                placeholder="you@company.com"
              />
            </div>
            <div className="form-group">
              <label className="form-label" htmlFor="password">Password</label>
              <input
                id="password"
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
                className="form-input"
                placeholder="Enter your password"
              />
            </div>
            <button type="submit" className="btn btn-primary">
              Sign In
            </button>
            <button
              type="button"
              onClick={() => navigate('/projects')}
              className="btn btn--secondary"
            >
              Demo sign in
            </button>
          </form>

          <p className="auth-footer">
            Don&apos;t have an account? <Link to="/register">Create one</Link>
          </p>
        </div>
      </div>
    </div>
  );
};

export default Login;
