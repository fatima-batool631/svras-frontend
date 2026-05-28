import { BellIcon, ChevronRightIcon } from './Icons';
import { useAuth } from '../context/AuthContext';

const getInitials = (name = 'SVRAS User') =>
  name
    .split(' ')
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0]?.toUpperCase())
    .join('') || 'SV';

const TopBar = ({ title, breadcrumb }) => {
  const { user } = useAuth();
  const initials = getInitials(user?.name);

  return (
    <header className="topbar">
    <div className="topbar__content">
      <div>
        <div className="topbar__title">{title}</div>
        <div className="topbar__breadcrumb">
          <span>{breadcrumb}</span>
          <ChevronRightIcon className="topbar__breadcrumb-icon" />
        </div>
      </div>

      <div className="topbar__actions">
        <button type="button" className="topbar__icon-button" aria-label="Notifications">
          <BellIcon />
        </button>
        <div className="topbar__avatar" title={user?.email || 'Signed in user'}>
          {initials}
        </div>
      </div>
    </div>
    </header>
  );
};

export default TopBar;