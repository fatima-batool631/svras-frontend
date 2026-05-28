import { Link } from 'react-router-dom';
import SeverityBadge from './SeverityBadge';

const getSeverityLabel = (riskScore = 0) => {
  if (riskScore >= 9) return 'CRITICAL';
  if (riskScore >= 7) return 'HIGH';
  if (riskScore >= 4) return 'MEDIUM';
  return 'LOW';
};

const ProjectCard = ({ project, canScan = true }) => {
  const severity = getSeverityLabel(project.riskScore);
  const progressWidth = `${Math.min((project.riskScore || 0) * 10, 100)}%`;
  const progressColor = severity === 'CRITICAL' ? '#ef4444' : severity === 'HIGH' ? '#f97316' : severity === 'MEDIUM' ? '#eab308' : '#22c55e';
  const scanLabel = project.latestScan
    ? `Last scan: ${new Date(project.latestScan.scannedAt).toLocaleString()}`
    : 'No scan run yet';

  return (
    <article className="project-card card">
      <div className="project-card__body">
        <div className="project-card__header">
          <div>
            <div className="project-card__title">{project.name}</div>
            <div className="project-card__meta-row">
              {project.techStack?.map((tag) => (
                <span key={tag} className="project-card__stack-tag">
                  {tag}
                </span>
              ))}
              {!project.techStack?.length ? <span className="project-card__stack-detail">No tech stack defined</span> : null}
            </div>
          </div>
          {project.riskScore !== undefined ? <SeverityBadge severity={severity} /> : null}
        </div>

        <div className="project-card__line-item">{scanLabel}</div>

        <div className="project-card__risk-row">
          <span>Risk Score</span>
          <strong>{project.riskScore !== undefined ? project.riskScore.toFixed(1) : '—'}</strong>
        </div>
        <div className="progress-bar" aria-hidden="true">
          <div
            className="progress-bar__fill"
            style={{ '--progress-width': progressWidth, '--progress-color': progressColor }}
          />
        </div>
      </div>

      <div className="project-card__footer">
        <span>{project.dependencyCount ?? 0} dependencies monitored</span>
        <div className="project-card__actions">
          <Link to={`/dashboard?projectId=${project._id}`} className="btn btn--secondary btn--small">
            View
          </Link>
          {canScan ? (
            <Link to={`/scan?projectId=${project._id}`} className="btn btn--primary btn--small">
              Scan
            </Link>
          ) : null}
        </div>
      </div>
    </article>
  );
};

export default ProjectCard;
