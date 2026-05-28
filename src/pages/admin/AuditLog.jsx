import { useEffect, useMemo, useState } from 'react';
import api from '../../services/api';
import Layout from '../../components/Layout';
import PageHero from '../../components/PageHero';
import LoadingSpinner from '../../components/LoadingSpinner';
import { getErrorMessage } from '../../utils/getErrorMessage';

const AuditLogPage = () => {
  const [logs, setLogs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [actionFilter, setActionFilter] = useState('ALL');
  const [error, setError] = useState('');

  useEffect(() => {
    const fetchLogs = async () => {
      try {
        const { data } = await api.get('/api/audit');
        setLogs(data);
      } catch (err) {
        setError(getErrorMessage(err, 'Failed to load audit logs'));
      } finally {
        setLoading(false);
      }
    };
    fetchLogs();
  }, []);

  const actionTypes = useMemo(() => {
    const types = new Set(logs.map((log) => log.action));
    return ['ALL', ...Array.from(types).sort()];
  }, [logs]);

  const filteredLogs = useMemo(() => {
    if (actionFilter === 'ALL') return logs;
    return logs.filter((log) => log.action === actionFilter);
  }, [logs, actionFilter]);

  const getUserLabel = (log) => {
    if (log.userId?.name) {
      return `${log.userId.name} (${log.userId.email})`;
    }
    return log.userId?.toString() || 'Unknown';
  };

  if (loading) {
    return (
      <Layout>
        <LoadingSpinner message="Loading audit logs..." />
      </Layout>
    );
  }

  return (
    <Layout>
      <PageHero
        badge="Compliance"
        title="Audit log"
        subtitle="Immutable record of security-relevant actions across the platform."
      />

      {error && <div className="alert alert-error">{error}</div>}

      <div className="filter-bar">
        <label className="form-label" style={{ margin: 0 }}>Filter by action</label>
        <select
          value={actionFilter}
          onChange={(e) => setActionFilter(e.target.value)}
          className="form-select"
          style={{ width: 'auto', minWidth: '14rem' }}
        >
          {actionTypes.map((action) => (
            <option key={action} value={action}>
              {action}
            </option>
          ))}
        </select>
      </div>

      <div className="table-wrapper">
        <table className="table">
          <thead>
            <tr>
              <th>Timestamp</th>
              <th>User</th>
              <th>Action</th>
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
              filteredLogs.map((log) => (
                <tr key={log._id}>
                  <td style={{ whiteSpace: 'nowrap' }}>
                    {new Date(log.timestamp).toLocaleString()}
                  </td>
                  <td>{getUserLabel(log)}</td>
                  <td className="cell-accent">{log.action}</td>
                  <td className="cell-text">{log.details}</td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </Layout>
  );
};

export default AuditLogPage;
