import { useEffect, useMemo, useState } from 'react';
import api from '../services/api';
import Layout from '../components/Layout';
import LoadingSpinner from '../components/LoadingSpinner';
import { useToast } from '../context/ToastContext';
import { getErrorMessage } from '../utils/getErrorMessage';
import {
  CalendarIcon,
  SearchIcon,
  ShieldAlertIcon,
  ScanIcon,
  UsersIcon,
  FileTextIcon,
  ClockIcon,
  PlusIcon,
} from '../components/Icons';

const actionIcons = {
  SCAN_COMPLETED: ScanIcon,
  USER_LOGGED_IN: UsersIcon,
  USER_REGISTERED: UsersIcon,
  REPORT_GENERATED: FileTextIcon,
  PROJECT_CREATED: PlusIcon,
  PROJECT_DELETED: ShieldAlertIcon,
  DEPENDENCY_ADDED: PlusIcon,
  DEPENDENCY_DELETED: ShieldAlertIcon,
};

const actionPalette = {
  SCAN_COMPLETED: '#3b82f6',
  USER_LOGGED_IN: '#22c55e',
  USER_REGISTERED: '#22c55e',
  REPORT_GENERATED: '#f97316',
  PROJECT_CREATED: '#38bdf8',
  PROJECT_DELETED: '#ef4444',
  DEPENDENCY_ADDED: '#eab308',
  DEPENDENCY_DELETED: '#ef4444',
};

const AuditLog = () => {
  const toast = useToast();
  const [logs, setLogs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState('ALL');
  const [search, setSearch] = useState('');
  const [error, setError] = useState('');

  useEffect(() => {
    const fetchLogs = async () => {
      try {
        const { data } = await api.get('/api/audit');
        setLogs(data);
      } catch (err) {
        const msg = getErrorMessage(err, 'Failed to load audit logs');
        setError(msg);
        toast.error(msg);
      } finally {
        setLoading(false);
      }
    };

    fetchLogs();
  }, [toast]);

  const actionTypes = useMemo(() => {
    const types = Array.from(new Set(logs.map((log) => log.action))).sort();
    return ['ALL', ...types];
  }, [logs]);

  const filteredLogs = useMemo(() => {
    return logs.filter((log) => {
      const matchesAction = filter === 'ALL' || log.action === filter;
      const haystack = `${log.action} ${log.details} ${log.userId?.name || ''} ${log.userId?.email || ''}`.toLowerCase();
      const matchesSearch = haystack.includes(search.toLowerCase());
      return matchesAction && matchesSearch;
    });
  }, [logs, filter, search]);

  if (loading) {
    return (
      <Layout title="Audit Log" breadcrumb="Administration / Audit Log">
        <LoadingSpinner message="Loading audit logs..." />
      </Layout>
    );
  }

  return (
    <Layout title="Audit Log" breadcrumb="Administration / Audit Log">
      <div className="page-header">
        <div>
          <h1 className="page-title">Audit Log</h1>
          <p className="page-subtitle">Track security, project, and access activity across the platform</p>
        </div>
        <button type="button" className="fake-select fake-select--compact">
          <CalendarIcon className="fake-select__icon" />
          <span>All available activity</span>
        </button>
      </div>

      {error && <div className="alert alert-error">{error}</div>}

      <section className="card audit-card">
        <div className="chip-row chip-row--scrollable">
          {actionTypes.map((action) => (
            <button
              key={action}
              type="button"
              className={`chip chip--filter ${filter === action ? 'is-active' : ''}`}
              onClick={() => setFilter(action)}
            >
              {action === 'ALL' ? 'All' : action}
            </button>
          ))}
        </div>

        <div className="table-toolbar table-toolbar--audit">
          <div className="table-search">
            <SearchIcon className="table-search__icon" />
            <input
              className="input input--search"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search audit entries"
            />
          </div>
        </div>

        <div className="audit-summary">
          {filteredLogs.length > 0 ? (
            filteredLogs.slice(0, 6).map((entry) => {
              const palette = actionPalette[entry.action] || actionPalette.REPORT_GENERATED;
              const Icon = actionIcons[entry.action] || ClockIcon;
              return (
                <div key={entry._id} className="audit-summary__item">
                  <div className="audit-summary__timestamp">{new Date(entry.timestamp).toLocaleString()}</div>
                  <div className="audit-summary__rail">
                    <span className="audit-summary__dot" style={{ backgroundColor: palette }} />
                    <span className="audit-summary__line" />
                  </div>
                  <div className="audit-summary__content">
                    <div className="audit-summary__title" style={{ color: palette }}>
                      <Icon className="audit-summary__icon" /> {entry.action}
                    </div>
                    <div className="audit-summary__meta">
                      {entry.userId?.name ? `${entry.userId.name} (${entry.userId.email})` : 'Unknown user'}
                    </div>
                    <div className="audit-summary__meta">{entry.details}</div>
                  </div>
                </div>
              );
            })
          ) : (
            <p className="empty-text">No logs match this filter.</p>
          )}
        </div>

        <div className="table-wrap">
          <table className="table">
            <thead>
              <tr>
                <th>Timestamp</th>
                <th>Action</th>
                <th>User</th>
                <th>Details</th>
              </tr>
            </thead>
            <tbody>
              {filteredLogs.length === 0 ? (
                <tr>
                  <td colSpan={4} className="table-empty">
                    No logs match this filter
                  </td>
                </tr>
              ) : (
                filteredLogs.map((entry) => {
                  const palette = actionPalette[entry.action] || actionPalette.REPORT_GENERATED;
                  const Icon = actionIcons[entry.action] || ClockIcon;
                  return (
                    <tr key={entry._id}>
                      <td className="table__mono table__muted">{new Date(entry.timestamp).toLocaleString()}</td>
                      <td>
                        <span className="audit-action" style={{ color: palette }}>
                          <Icon className="audit-action__icon" /> {entry.action}
                        </span>
                      </td>
                      <td>
                        <div className="user-cell user-cell--compact">
                          <div className="user-cell__avatar">
                            {(entry.userId?.name || 'SV').split(' ').map((part) => part[0]).join('').slice(0, 2).toUpperCase()}
                          </div>
                          <div className="user-cell__name">{entry.userId?.name || 'Unknown user'}</div>
                        </div>
                      </td>
                      <td className="table__clamp">{entry.details}</td>
                    </tr>
                  );
                })
              )}
            </tbody>
          </table>
        </div>
      </section>
    </Layout>
  );
};

export default AuditLog;
