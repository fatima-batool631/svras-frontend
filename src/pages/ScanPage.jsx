import { useEffect, useMemo, useState } from 'react';
import { Link, useNavigate, useSearchParams } from 'react-router-dom';
import api from '../services/api';
import Layout from '../components/Layout';
import PageHero from '../components/PageHero';
import LoadingSpinner from '../components/LoadingSpinner';
import { useScan } from '../context/ScanContext';
import { useToast } from '../context/ToastContext';
import { getErrorMessage } from '../utils/getErrorMessage';
import { ScanIcon, CheckCircleIcon, XIcon, CircleDotIcon, PackageIcon } from '../components/Icons';

const statusIcon = {
  pending: CircleDotIcon,
  scanning: ScanIcon,
  done: CheckCircleIcon,
  error: XIcon,
};

const ScanPage = () => {
  const [searchParams] = useSearchParams();
  const selectedProjectId = searchParams.get('projectId');
  const navigate = useNavigate();
  const { setScan } = useScan();
  const toast = useToast();
  const [projects, setProjects] = useState([]);
  const [project, setProject] = useState(null);
  const [dependencies, setDependencies] = useState([]);
  const [loading, setLoading] = useState(true);
  const [scanning, setScanning] = useState(false);
  const [error, setError] = useState('');
  const [scanStatus, setScanStatus] = useState('');
  const [scanWarnings, setScanWarnings] = useState([]);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const { data: projectsData } = await api.get('/api/projects');
        setProjects(projectsData);

        if (projectsData.length === 0) {
          setProject(null);
          setDependencies([]);
          return;
        }

        const fallbackProject = projectsData[0];
        const foundProject = projectsData.find((item) => item._id === selectedProjectId) || fallbackProject;
        setProject(foundProject);

        const { data: depsData } = await api.get(`/api/projects/${foundProject._id}/dependencies`);
        setDependencies(depsData);
      } catch (err) {
        setError(getErrorMessage(err, 'Failed to load project'));
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, [selectedProjectId]);

  const dependencyRows = useMemo(
    () =>
      dependencies.map((item) => ({
        ...item,
        status: 'pending',
      })),
    [dependencies]
  );

  const updateSelection = async (projectId) => {
    const found = projects.find((item) => item._id === projectId);
    if (!found) return;

    setProject(found);
    setLoading(true);
    setError('');

    try {
      const { data } = await api.get(`/api/projects/${found._id}/dependencies`);
      setDependencies(data);
      navigate(`/scan?projectId=${found._id}`, { replace: true });
    } catch (err) {
      setError(getErrorMessage(err, 'Failed to load dependencies'));
    } finally {
      setLoading(false);
    }
  };

  const runScan = async () => {
    if (!project) return;

    setError('');
    setScanWarnings([]);
    setScanStatus('Preparing npm dependency scan...');
    setScanning(true);

    try {
      console.log('[vuln-scan-ui] Starting scan', {
        projectId: project._id,
        dependencyCount: dependencies.length,
      });
      setScanStatus('Querying OSV.dev first, then NVD if needed...');
      const { data } = await api.post(`/api/scan/${project._id}`);
      console.log('[vuln-scan-ui] Scan response validated', {
        scanId: data.scan?._id,
        totalCVEs: data.scan?.totalCVEs,
        severityCounts: data.severityCounts || data.scan?.severityCounts,
        warnings: data.warnings?.length || 0,
      });
      setScan(data.scan._id);
      setScanWarnings(data.warnings || []);
      setScanStatus('Generating report view...');
      toast.success(`Scan completed - ${data.scan.totalCVEs} CVEs found`);
      navigate(`/reports?scanId=${data.scan._id}`);
    } catch (err) {
      const msg = getErrorMessage(err, 'Scan failed');
      console.error('[vuln-scan-ui] Scan failed', err);
      setError(msg);
      setScanStatus('');
      toast.error(msg);
      setScanning(false);
    }
  };

  if (loading) {
    return (
      <Layout title="Run Scan" breadcrumb="Security Platform / Scan">
        <LoadingSpinner message="Loading project..." />
      </Layout>
    );
  }

  if (error && !project) {
    return (
      <Layout title="Run Scan" breadcrumb="Security Platform / Scan">
        <div className="empty-state empty-state--compact">
          <div className="alert alert-error">{error}</div>
          <Link to="/projects/new" className="btn btn--primary">
            Create Project
          </Link>
        </div>
      </Layout>
    );
  }

  if (!project) {
    return (
      <Layout title="Run Scan" breadcrumb="Security Platform / Scan">
        <div className="empty-state empty-state--compact">
          <p>No projects are available yet.</p>
          <Link to="/projects/new" className="btn btn--primary">
            Create Project
          </Link>
        </div>
      </Layout>
    );
  }

  return (
    <Layout title="Run Scan" breadcrumb="Security Platform / Scan">
      <PageHero
        badge="Vulnerability scan"
        title={project.name}
        subtitle="Review npm dependencies below, then run an OSV-first scan with NVD fallback and affected-version matching."
      >
        <select
          value={project._id}
          onChange={(e) => updateSelection(e.target.value)}
          className="form-select form-select--compact"
        >
          {projects.map((item) => (
            <option key={item._id} value={item._id}>
              {item.name}
            </option>
          ))}
        </select>
      </PageHero>

      {error && <div className="alert alert-error">{error}</div>}

      <div className="two-column-layout">
        <section className="card scan-overview-card">
          <div className="section-title">Project Overview</div>
          <h2 className="project-heading">{project.name}</h2>
          {project.description ? <p className="section-subtitle">{project.description}</p> : null}
          <div className="chip-row">
            {project.techStack?.length ? (
              project.techStack.map((tag) => (
                <span key={tag} className="chip chip--info">
                  {tag}
                </span>
              ))
            ) : (
              <span className="empty-text">No tech stack defined</span>
            )}
          </div>

          <div className="summary-grid">
            <div>
              <div className="summary-grid__label">Dependencies</div>
              <div className="summary-grid__value">{dependencies.length}</div>
            </div>
            <div>
              <div className="summary-grid__label">Created</div>
              <div className="summary-grid__value">{new Date(project.createdAt).toLocaleDateString()}</div>
            </div>
            <div>
              <div className="summary-grid__label">Status</div>
              <div className="summary-grid__value">Ready</div>
            </div>
          </div>

          <div className="section-title section-title--spaced">Dependencies to scan</div>
          <div className="dependency-list">
            {dependencyRows.length > 0 ? (
              dependencyRows.map((item) => {
                const StatusIcon = statusIcon[item.status] || CircleDotIcon;
                return (
                  <div key={`${item.name}-${item.version}`} className="dependency-row">
                    <div className="dependency-row__left">
                      <div className="dependency-row__icon">
                        <PackageIcon />
                      </div>
                      <div>
                        <div className="dependency-row__name">{item.name}</div>
                        <div className="dependency-row__meta">{item.version}</div>
                      </div>
                    </div>
                    <div className={`dependency-row__status dependency-row__status--${item.status}`}>
                      <StatusIcon className="dependency-row__status-icon" />
                    </div>
                  </div>
                );
              })
            ) : (
              <p className="empty-text">Add dependencies to this project before scanning.</p>
            )}
          </div>
        </section>

        <section className="card scan-config-card">
          <div className="section-title">Scan configuration</div>
          <div className="info-list">
            <div className="info-row">
              <span>Scan Engine</span>
              <strong>OSV.dev + NVD</strong>
            </div>
            <div className="info-row">
              <span>Ecosystem</span>
              <strong>npm</strong>
            </div>
            <div className="info-row">
              <span>Method</span>
              <strong>Version-range matching</strong>
            </div>
          </div>

          <div className="callout callout--blue">
            This scan queries OSV.dev for each package@version, validates affected ranges, and falls back to NVD when OSV has no match.
          </div>

          {scanStatus ? <div className="alert alert-info">{scanStatus}</div> : null}

          {scanWarnings.length > 0 ? (
            <div className="alert alert-warning">
              Some dependencies could not be scanned: {scanWarnings.join('; ')}
            </div>
          ) : null}

          <button type="button" className="btn btn--primary btn--full btn--large" onClick={runScan} disabled={scanning || dependencies.length === 0}>
            <ScanIcon className="btn__icon" />
            {scanning ? 'Scanning vulnerabilities...' : 'Run Vulnerability Scan'}
          </button>

          <div className="muted-note">Rate limits are retried automatically with API response validation logged to the console.</div>
        </section>
      </div>
    </Layout>
  );
};

export default ScanPage;
