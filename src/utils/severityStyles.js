export const severityRowClass = (severity) => {
  switch (severity) {
    case 'CRITICAL':
      return 'severity-critical';
    case 'HIGH':
      return 'severity-high';
    case 'MEDIUM':
      return 'severity-medium';
    case 'LOW':
      return 'severity-low';
    default:
      return 'severity-unknown';
  }
};

export const riskScoreClass = (score) => {
  if (score >= 9) return 'risk-critical';
  if (score >= 7) return 'risk-high';
  if (score >= 4) return 'risk-medium';
  return 'risk-low';
};
