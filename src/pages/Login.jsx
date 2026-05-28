import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import api from '../services/api';
import { useAuth } from '../context/AuthContext';
import { useToast } from '../context/ToastContext';
import { getErrorMessage } from '../utils/getErrorMessage';
import { MailIcon, LockIcon, EyeIcon } from '../components/Icons';
import AuthLayout from '../components/auth/AuthLayout';
import AuthCard from '../components/auth/AuthCard';
import AuthInput from '../components/auth/AuthInput';
import AuthActions from '../components/auth/AuthActions';

const Login = () => {
  const navigate = useNavigate();
  const { login } = useAuth();
  const toast = useToast();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    try {
      const { data } = await api.post('/api/auth/login', { email, password });
      login(data.token, data.user);
      toast.success(`Welcome back, ${data.user.name}`);
      navigate('/projects');
    } catch (err) {
      const msg = getErrorMessage(err, 'Login failed');
      setError(msg);
      toast.error(msg);
    } finally {
      setLoading(false);
    }
  };

  return (
    <AuthLayout>
      <AuthCard eyebrow="Secure Access" title="Welcome back" subtitle="Sign in to your account" onSubmit={handleSubmit}>
        {error && <div className="alert alert-error">{error}</div>}

        <AuthInput
          id="login-email"
          label="Email"
          icon={MailIcon}
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder="sarah@example.com"
          autoComplete="email"
          required
        />

        <AuthInput
          id="login-password"
          label="Password"
          icon={LockIcon}
          trailingIcon={EyeIcon}
          type="password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          placeholder="Enter your password"
          autoComplete="current-password"
          required
        />

        <AuthActions
          submitLabel="Sign In"
          loadingLabel="Signing in..."
          loading={loading}
          footerText="Need a team account?"
          footerLinkText="Register"
          footerTo="/register"
        >
          <div className="auth-divider">
            <span>or</span>
          </div>
        </AuthActions>
      </AuthCard>
    </AuthLayout>
  );
};

export default Login;
