import { createContext, useCallback, useContext, useEffect, useState } from 'react';
import { setupApi } from '../services/api';

const AuthContext = createContext(null);
const TOKEN_KEY = 'svras-token';
const USER_KEY = 'svras-user';

const readStoredUser = () => {
  try {
    const raw = localStorage.getItem(USER_KEY);
    return raw ? JSON.parse(raw) : null;
  } catch (error) {
    return null;
  }
};

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(() => readStoredUser());
  const [token, setToken] = useState(() => localStorage.getItem(TOKEN_KEY));
  const [ready, setReady] = useState(false);
  const [onUnauthorizedCallback, setOnUnauthorizedCallback] = useState(null);

  const logout = useCallback(() => {
    setUser(null);
    setToken(null);
    localStorage.removeItem(TOKEN_KEY);
    localStorage.removeItem(USER_KEY);
  }, []);

  const login = useCallback((authToken, userData) => {
    setToken(authToken);
    setUser(userData);
    localStorage.setItem(TOKEN_KEY, authToken);
    localStorage.setItem(USER_KEY, JSON.stringify(userData));
  }, []);

  const registerUnauthorizedHandler = useCallback((handler) => {
    setOnUnauthorizedCallback(() => handler);
  }, []);

  useEffect(() => {
    if (!token) {
      localStorage.removeItem(TOKEN_KEY);
      localStorage.removeItem(USER_KEY);
    }

    setupApi(
      () => token,
      () => {
        logout();
        if (onUnauthorizedCallback) {
          onUnauthorizedCallback();
        }
      }
    );
    setReady(true);
  }, [token, logout, onUnauthorizedCallback]);

  const value = {
    user,
    token,
    ready,
    login,
    logout,
    registerUnauthorizedHandler,
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};
