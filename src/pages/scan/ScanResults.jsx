import { useEffect, useMemo, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import api from '../../services/api';
import Layout from '../../components/Layout';
import PageHero from '../../components/PageHero';
import LoadingSpinner from '../../components/LoadingSpinner';
import { useScan } from '../../context/ScanContext';
import { getErrorMessage } from '../../utils/getErrorMessage';
import { severityRowClass } from '../../utils/severityStyles';

const ScanResults = () => {
  const { scanId } = useParams();
  const { setScan } = useScan();
  const [scan, setScanData] = useState(null);
  const [cves, setCves] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [severityFilter, setSeverityFilter] = useState('ALL');
  const [sortByScore, setSortByScore] = useState(false);

  useEffect(() => {
    setScan(scanId);
  }, [scanId, setScan]);

  useEffect(() => {
    const fetchResults = async () => {
      try {
        const { data } = await api.get(`/api/scan/${scanId}`);
        setScanData(data.scan);
        setCves(data.cves);
      } catch (err) {
        setError(getErrorMessage(err, 'Failed to load scan results'));
      } finally {
        setLoading(false);
      }
    };
    fetchResults();
  }, [scanId]);

  const filteredCves = useMemo(() => {
    let list = [...cves];
    if (severityFilter !== 'ALL') {
      list = list.filter((cve) => cve.severity === severityFilter);
    }
    if (sortByScore) {
      list.sort((a, b) => b.cvssScore - a.cvssScore);
    }
    return list;
  }, [cves, severityFilter, sortByScore]);

  if (loading) {
    return (
      <Layout>
        <LoadingSpinner message="Loading scan results..." />
      </Layout>
    );
  }

  if (error) {
    return (
      <Layout>
        <div className="alert alert-error">{error}</div>
      </Layout>
    );
  }

  return (
    <Layout>
      <PageHero
        badge="Scan results"
        title="CVE analysis"
        subtitle={
          scan
            ? `Risk score ${scan.riskScore} · ${scan.totalCVEs} vulnerabilities identified`
            : 'Vulnerability findings for this scan'
        }
      >
        <Link to={`/dashboard/${scanId}`} className="btn btn-accent btn-sm">
          Dashboard
        </Link>
        <Link to={`/reports/${scanId}`} className="btn btn-secondary btn-sm">
          Report
        </Link>
      </PageHero>

      <div className="filter-bar">
        <select
          value={severityFilter}
          onChange={(e) => setSeverityFilter(e.target.value)}
          className="form-select"
          style={{ width: 'auto', minWidth: '11rem' }}
        >
          <option value="ALL">All severities</option>
          <option value="CRITICAL">Critical</option>
          <option value="HIGH">High</option>
          <option value="MEDIUM">Medium</option>
          <option value="LOW">Low</option>
          <option value="UNKNOWN">Unknown</option>
        </select>
        <button
          type="button"
          onClick={() => setSortByScore((s) => !s)}
          className="btn btn-secondary btn-sm"
        >
          {sortByScore ? 'Clear sort' : 'Sort by CVSS'}
        </button>
      </div>

      <div className="table-wrapper">
        <table className="table">
          <thead>
            <tr>
              <th>CVE ID</th>
              <th>Dependency</th>
              <th>Severity</th>
              <th>CVSS</th>
              <th>Description</th>
            </tr>
          </thead>
          <tbody>
            {filteredCves.length === 0 ? (
              <tr>
                <td colSpan={5} className="table-empty">
                  No CVEs match your filters
                </td>
              </tr>
            ) : (
              filteredCves.map((cve) => (
                <tr key={cve._id} className={severityRowClass(cve.severity)}>
                  <td className="cell-accent">{cve.cveId}</td>
                  <td>{cve.dependencyName}</td>
                  <td>{cve.severity}</td>
                  <td>{cve.cvssScore}</td>
                  <td className="cell-text">
                    {cve.description?.substring(0, 200)}
                    {cve.description?.length > 200 ? '…' : ''}
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </Layout>
  );
};

export default ScanResults;
