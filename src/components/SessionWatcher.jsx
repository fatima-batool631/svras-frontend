import { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useToast } from '../context/ToastContext';

const SessionWatcher = () => {
  const { registerUnauthorizedHandler } = useAuth();
  const toast = useToast();
  const navigate = useNavigate();

  useEffect(() => {
    registerUnauthorizedHandler(() => {
      toast.error('Your session has expired. Please log in again.');
      navigate('/login');
    });
  }, [registerUnauthorizedHandler, toast, navigate]);

  return null;
};

export default SessionWatcher;
