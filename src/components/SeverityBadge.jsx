const severityClassName = {
  CRITICAL: 'severity-badge severity-badge--critical',
  HIGH: 'severity-badge severity-badge--high',
  MEDIUM: 'severity-badge severity-badge--medium',
  LOW: 'severity-badge severity-badge--low',
};

const SeverityBadge = ({ severity }) => (
  <span className={severityClassName[severity] || 'severity-badge'}>{severity}</span>
);

export default SeverityBadge;