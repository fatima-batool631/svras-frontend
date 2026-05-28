import { useEffect, useRef, useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useScan } from '../context/ScanContext';
import { useToast } from '../context/ToastContext';
import '../styles/navbar.css';

const Navbar = () => {
  const { user, logout } = useAuth();
  const { lastScanId } = useScan();
  const toast = useToast();
  const navigate = useNavigate();
  const location = useLocation();
  const [adminOpen, setAdminOpen] = useState(false);
  const dropdownRef = useRef(null);

  useEffect(() => {
    const handleClickOutside = (e) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target)) {
        setAdminOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const handleLogout = () => {
    logout();
    toast.success('Logged out successfully');
    navigate('/login');
  };

  const isActive = (path) =>
    location.pathname === path || location.pathname.startsWith(`${path}/`);

  return (
    <nav className="navbar">
      <Link to="/projects" className="navbar-brand">
        SVRAS
      </Link>

      <div className="navbar-links">
        <Link
          to="/projects"
          className={`nav-link ${isActive('/projects') ? 'active' : ''}`}
        >
          Projects
        </Link>

        {lastScanId && (
          <Link
            to={`/dashboard/${lastScanId}`}
            className={`nav-link ${location.pathname.includes('/dashboard') ? 'active' : ''}`}
          >
            Dashboard
          </Link>
        )}

        {user?.role === 'admin' && (
          <div className="nav-dropdown" ref={dropdownRef}>
            <button
              type="button"
              className="nav-dropdown-toggle"
              onClick={() => setAdminOpen((o) => !o)}
              aria-expanded={adminOpen}
            >
              Admin ▾
            </button>
            {adminOpen && (
              <div className="nav-dropdown-menu">
                <Link
                  to="/admin/users"
                  className="nav-dropdown-item"
                  onClick={() => setAdminOpen(false)}
                >
                  Users
                </Link>
                <Link
                  to="/admin/audit"
                  className="nav-dropdown-item"
                  onClick={() => setAdminOpen(false)}
                >
                  Audit Log
                </Link>
              </div>
            )}
          </div>
        )}

        <span className="navbar-user">
          {user?.name} · {user?.role}
        </span>

        <button type="button" onClick={handleLogout} className="btn btn-primary btn-sm">
          Logout
        </button>
      </div>
    </nav>
  );
};

export default Navbar;
