import { useEffect, useMemo, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import Layout from '../components/Layout';
import StatCard from '../components/StatCard';
import SeverityBadge from '../components/SeverityBadge';
import LoadingSpinner from '../components/LoadingSpinner';
import api from '../services/api';
import { getErrorMessage } from '../utils/getErrorMessage';
import { riskScoreClass } from '../utils/severityStyles';
import {
  GaugeIcon,
  ScanIcon,
  AlertTriangleIcon,
  DatabaseIcon,
  ShieldAlertIcon,
  ChartPieIcon,
  RefreshIcon,
  DownloadIcon,
  ClockIcon,
} from '../components/Icons';

const statIcons = {
  gauge: GaugeIcon,
  scan: ScanIcon,
  alert: AlertTriangleIcon,
  risk: ShieldAlertIcon,
  shield: DatabaseIcon,
};

const getSeverityLabel = (riskScore = 0) => {
  if (riskScore >= 9) return 'CRITICAL';
  if (riskScore >= 7) return 'HIGH';
  if (riskScore >= 4) return 'MEDIUM';
  return 'LOW';
};

const polarToCartesian = (cx, cy, radius, angleDeg) => {
  const angleRad = ((angleDeg - 90) * Math.PI) / 180.0;
  return {
    x: cx + radius * Math.cos(angleRad),
    y: cy + radius * Math.sin(angleRad),
  };
};

const describeArc = (cx, cy, radius, startAngle, endAngle) => {
  const start = polarToCartesian(cx, cy, radius, endAngle);
  const end = polarToCartesian(cx, cy, radius, startAngle);
  const largeArcFlag = endAngle - startAngle <= 180 ? '0' : '1';

  return [`M ${cx} ${cy}`, `L ${start.x} ${start.y}`, `A ${radius} ${radius} 0 ${largeArcFlag} 0 ${end.x} ${end.y}`, 'Z'].join(' ');
};

const Dashboard = () => {
  const [searchParams] = useSearchParams();
  const projectId = searchParams.get('projectId');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [selectedProject, setSelectedProject] = useState(null);
  const [dependencies, setDependencies] = useState([]);
  const [latestScan, setLatestScan] = useState(null);
  const [dashboard, setDashboard] = useState(null);
  const [scanHistory, setScanHistory] = useState([]);

  useEffect(() => {
    const fetchDashboard = async () => {
      try {
        const { data: projectsData } = await api.get('/api/projects');

        if (projectsData.length === 0) {
          setSelectedProject(null);
          setDependencies([]);
          setLatestScan(null);
          setDashboard(null);
          setScanHistory([]);
          return;
        }

        const project = projectsData.find((item) => item._id === projectId) || projectsData[0];
        setSelectedProject(project);

        const [dependenciesRes, historyRes] = await Promise.all([
          api.get(`/api/projects/${project._id}/dependencies`),
          api.get(`/api/scan/history/${project._id}`),
        ]);

        const latest = historyRes.data[0] || null;
        setDependencies(dependenciesRes.data);
        setScanHistory(historyRes.data);
        setLatestScan(latest);

        if (latest) {
          const { data: dashboardData } = await api.get(`/api/dashboard/${latest._id}`);
          setDashboard(dashboardData);
        } else {
          setDashboard(null);
        }
      } catch (err) {
        setError(getErrorMessage(err, 'Failed to load dashboard'));
      } finally {
        setLoading(false);
      }
    };

    fetchDashboard();
  }, [projectId]);

  const totalCVEs = dashboard?.totalCVEs || 0;
  const severityCounts = dashboard?.countBySeverity || { critical: 0, high: 0, medium: 0, low: 0 };
  const severityDistribution = [
    { label: 'High Risk', sourceLabel: 'Critical', count: severityCounts.critical || 0, color: '#dc2626' },
    { label: 'Medium Risk', sourceLabel: 'High', count: severityCounts.high || 0, color: '#f97316' },
    { label: 'Low Risk', sourceLabel: 'Medium', count: severityCounts.medium || 0, color: '#facc15' },
    { label: 'Safe', sourceLabel: 'Low', count: severityCounts.low || 0, color: '#22c55e' },
  ];

  const dependencyCounts = useMemo(() => {
    const counts = new Map();
    (dashboard?.cveList || []).forEach((cve) => {
      const key = cve.dependencyName || 'Unknown';
      counts.set(key, (counts.get(key) || 0) + 1);
    });
    return Array.from(counts.entries())
      .map(([name, count]) => ({ name, count }))
      .sort((a, b) => b.count - a.count)
      .slice(0, 6);
  }, [dashboard]);

  const totalSeverity = severityDistribution.reduce((sum, item) => sum + item.count, 0) || 1;

  const stats = selectedProject
    ? [
        {
          label: 'Risk score',
          value: latestScan ? latestScan.riskScore.toFixed(1) : '0.0',
          trend: latestScan ? getSeverityLabel(latestScan.riskScore) : 'No scan yet',
          icon: 'risk',
          accent: latestScan && latestScan.riskScore >= 7 ? 'red' : 'blue',
        },
        {
          label: 'CVEs found',
          value: totalCVEs,
          trend: 'Current scan output',
          icon: 'shield',
          accent: 'orange',
        },
        {
          label: 'Dependencies',
          value: dependencies.length,
          trend: 'Packages under review',
          icon: 'shield',
          accent: 'blue',
        },
        {
          label: 'Critical',
          value: severityCounts.critical || 0,
          trend: 'Severity breakdown',
          icon: 'alert',
          accent: 'red',
        },
        {
          label: 'History',
          value: scanHistory.length,
          trend: 'Past scans on this project',
          icon: 'scan',
          accent: 'green',
        },
      ]
    : [];

  if (loading) {
    return (
      <Layout title="Dashboard" breadcrumb="Security Platform / Dashboard" contentClassName="page__container--wide">
        <LoadingSpinner message="Loading dashboard..." />
      </Layout>
    );
  }

  if (error) {
    return (
      <Layout title="Dashboard" breadcrumb="Security Platform / Dashboard" contentClassName="page__container--wide">
        <div className="alert alert-error">{error}</div>
      </Layout>
    );
  }

  if (!selectedProject) {
    return (
      <Layout title="Dashboard" breadcrumb="Security Platform / Dashboard" contentClassName="page__container--wide">
        <div className="empty-state">
          <p>No projects are available yet.</p>
          <Link to="/projects/new" className="btn btn--primary">
            Create Project
          </Link>
        </div>
      </Layout>
    );
  }

  let angleAcc = 0;

  return (
    <Layout
      title={selectedProject.name}
      breadcrumb={`Projects / ${selectedProject.name} / Dashboard`}
      contentClassName="page__container--wide"
    >
      <div className="page-header page-header--dashboard">
        <div>
          <h1 className="page-title">{selectedProject.name}</h1>
          <p className="page-subtitle">
            {latestScan
              ? `Last scan: ${new Date(latestScan.scannedAt).toLocaleString()}`
              : 'No scan has been run yet. Add dependencies and launch a scan.'}
          </p>
        </div>
        <div className="action-group">
          <Link to={`/scan?projectId=${selectedProject._id}`} className="btn btn--secondary">
            <RefreshIcon className="btn__icon" /> Rescan
          </Link>
          <Link
            to={latestScan ? `/reports?scanId=${latestScan._id}` : `/scan?projectId=${selectedProject._id}`}
            className="btn btn--primary"
          >
            <DownloadIcon className="btn__icon" /> Download Report
          </Link>
        </div>
      </div>

      <section className="stat-grid stat-grid--five">
        {stats.map((item) => {
          const Icon = statIcons[item.icon];
            return <StatCard key={item.label} {...item} icon={Icon} />;
        })}
      </section>

      <section className="two-column-layout two-column-layout--dashboard">
        <article className="card chart-card">
          <div className="card__header">
            <div>
              <div className="section-title">Severity distribution</div>
              <div className="section-subtitle">Live scan findings from the backend</div>
            </div>
            <ChartPieIcon className="card__header-icon" />
          </div>

          {latestScan ? (
            <>
              <div className="pie-figure">
                <svg viewBox="0 0 220 220" className="pie-chart" aria-label="Severity distribution chart">
                  <circle cx="110" cy="110" r="82" className="pie-chart__base" />
                  {severityDistribution.map((slice) => {
                    const sliceAngle = (slice.count / totalSeverity) * 360;
                    const path = describeArc(110, 110, 82, angleAcc, angleAcc + sliceAngle);
                    angleAcc += sliceAngle;
                    return (
                      <path key={slice.label} d={path} fill={slice.color}>
                        <title>{`${slice.label}: ${slice.count} ${slice.count === 1 ? 'finding' : 'findings'}`}</title>
                      </path>
                    );
                  })}
                  <circle cx="110" cy="110" r="52" className="pie-chart__inner" />
                </svg>
                <div className="pie-chart__center" aria-hidden="true">
                  <div className="pie-chart__label">{selectedProject.name}</div>
                  <div className="pie-chart__sub">{totalCVEs} findings</div>
                </div>
              </div>

              <div className="legend-grid">
                {severityDistribution.map((item) => (
                  <div key={item.label} className="legend-item">
                    <span className="legend-item__dot" style={{ backgroundColor: item.color }} />
                    <span>{item.label}</span>
                    <small>{item.sourceLabel}</small>
                    <strong>{item.count}</strong>
                  </div>
                ))}
              </div>
            </>
          ) : (
            <p className="empty-text">Run a scan to populate severity analytics.</p>
          )}
        </article>

        <article className="card gauge-card">
          <div className="card__header">
            <div>
              <div className="section-title">Risk assessment</div>
              <div className="section-subtitle">Aggregated dependency exposure score</div>
            </div>
            <ShieldAlertIcon className="card__header-icon" />
          </div>

          {latestScan ? (
            <div className="gauge">
              <svg viewBox="0 0 180 180" className="gauge__svg" aria-label="Risk gauge">
                <circle cx="90" cy="90" r="54" className="gauge__track" />
                <circle
                  cx="90"
                  cy="90"
                  r="54"
                  className="gauge__progress"
                  strokeDasharray={2 * Math.PI * 54}
                  strokeDashoffset={2 * Math.PI * 54 - ((2 * Math.PI * 54) * latestScan.riskScore) / 10}
                />
                <circle cx="90" cy="90" r="38" className="gauge__core" />
                <text x="90" y="92" textAnchor="middle" className={`gauge__score ${riskScoreClass(latestScan.riskScore)}`}>
                  {latestScan.riskScore.toFixed(1)}
                </text>
                <text x="90" y="108" textAnchor="middle" className="gauge__label">
                  {getSeverityLabel(latestScan.riskScore)}
                </text>
              </svg>
            </div>
          ) : (
            <p className="empty-text">No scan data available yet.</p>
          )}

          <div className="score-table">
            <div className="score-table__header">
              <span>Component</span>
              <span>CVEs</span>
            </div>
            {dependencyCounts.length > 0 ? (
              dependencyCounts.map((item) => (
                <div key={item.name} className="score-table__row">
                  <span>{item.name}</span>
                  <strong>{item.count}</strong>
                </div>
              ))
            ) : (
              <div className="score-table__row">
                <span>No dependency breakdown yet</span>
                <strong>—</strong>
              </div>
            )}
          </div>
        </article>
      </section>

      <section className="card table-card">
        <div className="card__header card__header--table">
          <div>
            <div className="section-title">Recent CVEs</div>
            <div className="section-subtitle">Latest findings from the selected project</div>
          </div>
          <div className="table-toolbar">
            <Link to={`/scan?projectId=${selectedProject._id}`} className="btn btn--secondary btn--small">
              <ScanIcon className="btn__icon" /> Run scan
            </Link>
            <Link
              to={latestScan ? `/reports?scanId=${latestScan._id}` : `/scan?projectId=${selectedProject._id}`}
              className="btn btn--primary btn--small"
            >
              <DownloadIcon className="btn__icon" /> Report
            </Link>
          </div>
        </div>

        {latestScan && dashboard?.cveList?.length ? (
          <div className="table-wrap">
            <table className="table">
              <thead>
                <tr>
                  <th>CVE ID</th>
                  <th>Dependency</th>
                  <th>Severity</th>
                  <th>CVSS Score</th>
                  <th>Description</th>
                </tr>
              </thead>
              <tbody>
                {dashboard.cveList.slice(0, 6).map((item) => (
                  <tr key={item.cveId}>
                    <td className="table__mono table__link">{item.cveId}</td>
                    <td>{item.dependencyName}</td>
                    <td><SeverityBadge severity={item.severity} /></td>
                    <td>
                      <span className={`score-pill score-pill--${item.severity.toLowerCase()}`}>{item.cvssScore.toFixed(1)}</span>
                    </td>
                    <td className="table__clamp">{item.description}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        ) : (
          <div className="empty-state empty-state--compact">
            <p>No vulnerabilities to show yet. Run a scan to load live findings.</p>
            <Link to={`/scan?projectId=${selectedProject._id}`} className="btn btn--primary">
              Run Scan
            </Link>
          </div>
        )}
      </section>

      <section className="card timeline-card">
        <div className="card__header">
          <div>
            <div className="section-title">Scan history</div>
            <div className="section-subtitle">Recent backend scan timeline</div>
          </div>
          <ClockIcon className="card__header-icon" />
        </div>

        <div className="timeline-list">
          {scanHistory.length > 0 ? (
            scanHistory.map((entry) => (
              <div key={entry._id} className="timeline-item">
                <div className="timeline-item__time">{new Date(entry.scannedAt).toLocaleString()}</div>
                <div className="timeline-item__rail">
                  <span className="timeline-item__dot" />
                  <span className="timeline-item__line" />
                </div>
                <div className="timeline-item__summary">
                  <div className="timeline-item__risk">Risk score {entry.riskScore.toFixed(1)}</div>
                  <div className="timeline-item__cves">{entry.totalCVEs} CVEs found</div>
                </div>
              </div>
            ))
          ) : (
            <p className="empty-text">No scan history available for this project.</p>
          )}
        </div>
      </section>
    </Layout>
  );
};

export default Dashboard;
