import { useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import api from '../../services/api';
import Layout from '../../components/Layout';
import PageHero from '../../components/PageHero';
import LoadingSpinner from '../../components/LoadingSpinner';
import { useScan } from '../../context/ScanContext';
import { useToast } from '../../context/ToastContext';
import { getErrorMessage } from '../../utils/getErrorMessage';

const ScanPage = () => {
  const { projectId } = useParams();
  const navigate = useNavigate();
  const { setScan } = useScan();
  const toast = useToast();
  const [project, setProject] = useState(null);
  const [dependencies, setDependencies] = useState([]);
  const [loading, setLoading] = useState(true);
  const [scanning, setScanning] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [projectsRes, depsRes] = await Promise.all([
          api.get('/api/projects'),
          api.get(`/api/projects/${projectId}/dependencies`),
        ]);
        const found = projectsRes.data.find((p) => p._id === projectId);
        if (!found) {
          setError('Project not found');
        } else {
          setProject(found);
          setDependencies(depsRes.data);
        }
      } catch (err) {
        setError(getErrorMessage(err, 'Failed to load project'));
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, [projectId]);

  const runScan = async () => {
    setError('');
    setScanning(true);

    try {
      const { data } = await api.post(`/api/scan/${projectId}`);
      setScan(data.scan._id);
      toast.success(`Scan completed — ${data.scan.totalCVEs} CVEs found`);
      navigate(`/scan/results/${data.scan._id}`);
    } catch (err) {
      const msg = getErrorMessage(err, 'Scan failed');
      setError(msg);
      toast.error(msg);
      setScanning(false);
    }
  };

  if (loading) {
    return (
      <Layout>
        <LoadingSpinner message="Loading project..." />
      </Layout>
    );
  }

  if (error && !project) {
    return (
      <Layout>
        <div className="alert alert-error">{error}</div>
      </Layout>
    );
  }

  return (
    <Layout>
      <PageHero
        badge="Vulnerability scan"
        title={project?.name || 'Scan'}
        subtitle="Review dependencies below, then run an NVD-powered scan to identify CVEs and risk exposure."
      />

      {error && <div className="alert alert-error">{error}</div>}

      <div className="section-panel">
        <h2 className="dependency-section-title">Dependencies to scan</h2>
        {dependencies.length === 0 ? (
          <p className="empty-text">Add dependencies to this project before scanning.</p>
        ) : (
          <ul className="dependency-list">
            {dependencies.map((dep) => (
              <li key={dep._id} className="dependency-item">
                <strong>{dep.name}</strong> @ {dep.version}
              </li>
            ))}
          </ul>
        )}

        <button
          type="button"
          onClick={runScan}
          disabled={scanning || dependencies.length === 0}
          className="btn btn-accent"
          style={{ marginTop: '1.5rem' }}
        >
          {scanning && <span className="spinner" />}
          {scanning ? 'Scanning vulnerabilities...' : 'Run Vulnerability Scan'}
        </button>
      </div>
    </Layout>
  );
};

export default ScanPage;
