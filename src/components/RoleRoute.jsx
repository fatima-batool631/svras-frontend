import { Navigate, Outlet } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import LoadingSpinner from './LoadingSpinner';

const RoleRoute = ({ roles, fallback = '/projects' }) => {
  const { token, user, ready } = useAuth();

  if (!ready) {
    return <LoadingSpinner message="Checking access..." />;
  }

  if (!token) {
    return <Navigate to="/login" replace />;
  }

  if (!roles.includes(user?.role)) {
    return <Navigate to={fallback} replace />;
  }

  return <Outlet />;
};

export default RoleRoute;
