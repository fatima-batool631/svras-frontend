import { NavLink } from 'react-router-dom';
import {
  ShieldLockIcon,
  ChartPieIcon,
  DatabaseIcon,
  ScanIcon,
  FileTextIcon,
  UsersIcon,
  ClockIcon,
  ArrowLeftIcon,
} from './Icons';
import { useAuth } from '../context/AuthContext';
import { useNavigate } from 'react-router-dom';
import { canGenerateReports, canRunScans, canUseAdminArea } from '../utils/roles';

const getInitials = (name = 'SVRAS User') =>
  name
    .split(' ')
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0]?.toUpperCase())
    .join('') || 'SV';

const navSections = [
  {
    label: 'Main',
    items: [
      { to: '/projects', label: 'Projects', icon: ChartPieIcon },
      { to: '/dashboard', label: 'Dashboard', icon: DatabaseIcon },
      { to: '/reports', label: 'Reports', icon: FileTextIcon, permission: canGenerateReports },
    ],
  },
  {
    label: 'Security',
    items: [
      { to: '/scan', label: 'Scan', icon: ScanIcon, permission: canRunScans },
      { to: '/admin/audit', label: 'Audit Log', icon: ClockIcon, permission: canUseAdminArea },
    ],
  },
  {
    label: 'Admin',
    items: [{ to: '/admin/users', label: 'User Management', icon: UsersIcon, permission: canUseAdminArea }],
  },
];

const Sidebar = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const initials = getInitials(user?.name);

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <aside className="sidebar">
      <div>
      <div className="sidebar__brand">
        <div className="sidebar__logo">
          <ShieldLockIcon className="sidebar__logo-icon" />
        </div>
        <div>
          <div className="sidebar__title">SVRAS</div>
          <div className="sidebar__subtitle">Security Platform</div>
        </div>
      </div>

      {navSections.map((section) => {
        const visibleItems = section.items.filter((item) => !item.permission || item.permission(user));
        if (visibleItems.length === 0) return null;

        return (
        <div key={section.label} className="sidebar__section">
          <div className="sidebar__section-label">{section.label}</div>
          <nav className="sidebar__nav">
            {visibleItems.map((item) => {
              const Icon = item.icon;
              return (
                <NavLink
                  key={item.to}
                  to={item.to}
                  className={({ isActive }) => `sidebar__link ${isActive ? 'is-active' : ''}`}
                >
                  <Icon className="sidebar__link-icon" />
                  <span>{item.label}</span>
                </NavLink>
              );
            })}
          </nav>
        </div>
        );
      })}
      </div>

      <div className="sidebar__profile">
        <div className="sidebar__avatar">{initials}</div>
        <div className="sidebar__profile-body">
          <div className="sidebar__profile-name">{user?.name || 'Signed in user'}</div>
          <div className="sidebar__profile-role">{user?.role || 'developer'}</div>
        </div>
        <button type="button" className="sidebar__logout" title="Logout" onClick={handleLogout}>
          <ArrowLeftIcon className="sidebar__logout-icon" />
        </button>
      </div>
    </aside>
  );
};

export default Sidebar;
