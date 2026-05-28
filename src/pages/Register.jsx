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

const Register = () => {
  const navigate = useNavigate();
  const { login } = useAuth();
  const toast = useToast();
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [role, setRole] = useState('developer');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');

    if (password !== confirmPassword) {
      setError('Passwords do not match');
      return;
    }

    setLoading(true);

    try {
      const { data } = await api.post('/api/auth/register', {
        name,
        email,
        password,
        role,
      });
      login(data.token, data.user);
      toast.success(`Account created for ${data.user.name}`);
      navigate('/projects');
    } catch (err) {
      const msg = getErrorMessage(err, 'Registration failed');
      setError(msg);
      toast.error(msg);
    } finally {
      setLoading(false);
    }
  };

  return (
    <AuthLayout eyebrow="Get Started">
      <AuthCard eyebrow="Create Account" title="Create your account" subtitle="Provision access for your security team" wide onSubmit={handleSubmit}>
        {error && <div className="alert alert-error">{error}</div>}

        <div className="auth-form-grid">
          <AuthInput
            id="register-name"
            label="Full Name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            autoComplete="name"
            required
          />

          <AuthInput
            id="register-email"
            label="Email"
            icon={MailIcon}
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            autoComplete="email"
            required
          />
        </div>

        <div className="auth-form-grid">
          <AuthInput
            id="register-password"
            label="Password"
            icon={LockIcon}
            trailingIcon={EyeIcon}
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            autoComplete="new-password"
            minLength={6}
            required
          />

          <AuthInput
            id="register-confirm"
            label="Confirm Password"
            icon={LockIcon}
            trailingIcon={EyeIcon}
            type="password"
            value={confirmPassword}
            onChange={(e) => setConfirmPassword(e.target.value)}
            autoComplete="new-password"
            minLength={6}
            required
          />
        </div>

        <div className="field auth-field">
          <label className="field__label" htmlFor="register-role">
            Role
          </label>
          <select id="register-role" className="input" value={role} onChange={(e) => setRole(e.target.value)}>
            <option value="developer">Developer</option>
            <option value="analyst">Security Analyst</option>
            <option value="admin">Admin</option>
          </select>
        </div>

        <AuthActions
          submitLabel="Create Account"
          loadingLabel="Creating account..."
          loading={loading}
          footerText="Already have an account?"
          footerLinkText="Sign in"
          footerTo="/login"
        />
      </AuthCard>
    </AuthLayout>
  );
};

export default Register;
