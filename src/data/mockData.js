export const userProfile = {
  name: 'Sarah Mitchell',
  role: 'Security Analyst',
  initials: 'SM',
  email: 'sarah.mitchell@northwind.com',
};

export const loginFeatures = [
  'Real-time CVE scanning via NVD database',
  'Automated risk scoring and analysis',
  'Comprehensive audit trail and reporting',
];

export const projects = [
  {
    id: 'apollo-payments',
    name: 'Apollo Payments Gateway',
    stack: 'Spring Boot',
    stackDetail: 'Java 17 • PostgreSQL • Redis',
    lastScan: 'May 28, 2026 08:42 UTC',
    riskScore: 9.4,
    dependencyCount: 14,
    scanCount: 18,
    criticalIssues: 7,
    accent: 'critical',
  },
  {
    id: 'atlas-portal',
    name: 'Atlas Customer Portal',
    stack: 'React',
    stackDetail: 'React 19 • Node 20 • MongoDB',
    lastScan: 'May 27, 2026 19:15 UTC',
    riskScore: 6.8,
    dependencyCount: 23,
    scanCount: 11,
    criticalIssues: 2,
    accent: 'high',
  },
  {
    id: 'nebula-analytics',
    name: 'Nebula Analytics Engine',
    stack: 'Python',
    stackDetail: 'Python 3.11 • FastAPI • Pandas',
    lastScan: 'May 26, 2026 12:04 UTC',
    riskScore: 3.9,
    dependencyCount: 31,
    scanCount: 24,
    criticalIssues: 0,
    accent: 'low',
  },
];

export const currentProject = {
  name: 'Apollo Payments Gateway',
  scanTimestamp: 'May 28, 2026 08:42 UTC',
  analyst: 'Sarah Mitchell',
  owner: 'Northwind Financial',
  createdAt: 'February 4, 2026',
  techStack: ['Spring Boot', 'log4j-core', 'PostgreSQL', 'Redis'],
  dependencies: 14,
  dependencyRows: [
    { name: 'log4j-core', version: '2.14.1', status: 'done' },
    { name: 'spring-core', version: '5.3.18', status: 'done' },
    { name: 'jackson-databind', version: '2.13.0', status: 'scanning' },
    { name: 'hibernate-core', version: '5.6.15.Final', status: 'pending' },
    { name: 'commons-collections', version: '3.2.2', status: 'error' },
  ],
};

export const projectStats = [
  { label: 'Total Projects', value: '12', trend: '+2 this month', accent: 'blue', icon: 'projects' },
  { label: 'Scans Completed', value: '148', trend: '96% coverage', accent: 'green', icon: 'scan' },
  { label: 'Critical Issues', value: '19', trend: 'Needs attention', accent: 'red', icon: 'alert' },
  { label: 'Active Risks', value: '34', trend: '8 high-priority', accent: 'orange', icon: 'risk' },
];

export const dashboardStats = [
  { label: 'Risk Score', value: '9.4', trend: 'Critical exposure', accent: 'red', icon: 'gauge' },
  { label: 'Total CVEs', value: '18', trend: '+5 since last scan', accent: 'blue', icon: 'scan' },
  { label: 'Critical', value: '4', trend: 'Immediate action', accent: 'red', icon: 'alert' },
  { label: 'High', value: '6', trend: 'Priority remediation', accent: 'orange', icon: 'risk' },
  { label: 'Medium / Low', value: '8', trend: 'Monitor and patch', accent: 'green', icon: 'shield' },
];

export const vulnerabilityDistribution = [
  { label: 'Critical', count: 4, color: '#ef4444' },
  { label: 'High', count: 6, color: '#f97316' },
  { label: 'Medium', count: 5, color: '#eab308' },
  { label: 'Low', count: 3, color: '#22c55e' },
];

export const riskBreakdown = [
  { component: 'log4j-core 2.14.1', score: 9.8 },
  { component: 'spring-core 5.3.18', score: 8.9 },
  { component: 'jackson-databind 2.13.0', score: 7.1 },
  { component: 'commons-collections 3.2.2', score: 9.4 },
  { component: 'hibernate-core 5.6.15.Final', score: 6.2 },
];

export const vulnerabilities = [
  {
    cveId: 'CVE-2021-44228',
    dependency: 'log4j-core 2.14.1',
    severity: 'CRITICAL',
    cvss: 10.0,
    description:
      'Log4Shell remote code execution vulnerability triggered through crafted logging input. Exploitation allows full application compromise.',
    published: '2021-12-10',
  },
  {
    cveId: 'CVE-2022-22965',
    dependency: 'spring-core 5.3.18',
    severity: 'CRITICAL',
    cvss: 9.8,
    description:
      'Spring4Shell enables remote code execution when deployed on vulnerable servlet containers with writable file paths.',
    published: '2022-03-31',
  },
  {
    cveId: 'CVE-2023-20873',
    dependency: 'spring-core 5.3.18',
    severity: 'HIGH',
    cvss: 8.1,
    description:
      'Spring Security vulnerability allowing authorization bypass in specific OAuth2 request flows.',
    published: '2023-04-18',
  },
  {
    cveId: 'CVE-2021-4104',
    dependency: 'commons-collections 3.2.2',
    severity: 'HIGH',
    cvss: 8.8,
    description:
      'Apache ActiveMQ deserialization flaw commonly chained with commons-collections gadget payloads for remote execution.',
    published: '2021-11-11',
  },
  {
    cveId: 'CVE-2023-6378',
    dependency: 'jackson-databind 2.13.0',
    severity: 'MEDIUM',
    cvss: 6.5,
    description:
      'Potential denial-of-service and unsafe polymorphic type handling during JSON deserialization.',
    published: '2023-12-08',
  },
  {
    cveId: 'CVE-2024-25710',
    dependency: 'hibernate-core 5.6.15.Final',
    severity: 'LOW',
    cvss: 4.3,
    description:
      'Lower severity SQL injection hardening issue in query construction with complex criteria builders.',
    published: '2024-05-07',
  },
];

export const scanHistory = [
  { timestamp: '2026-05-28 08:42', risk: 9.4, cves: 18, accent: 'critical' },
  { timestamp: '2026-05-22 14:20', risk: 7.9, cves: 15, accent: 'high' },
  { timestamp: '2026-05-14 11:08', risk: 5.1, cves: 11, accent: 'medium' },
  { timestamp: '2026-05-06 09:16', risk: 3.8, cves: 7, accent: 'low' },
];

export const scanDependencies = [
  { name: 'log4j-core', version: '2.14.1', status: 'done' },
  { name: 'spring-core', version: '5.3.18', status: 'done' },
  { name: 'jackson-databind', version: '2.13.0', status: 'scanning' },
  { name: 'commons-collections', version: '3.2.2', status: 'pending' },
  { name: 'hibernate-core', version: '5.6.15.Final', status: 'error' },
  { name: 'postgresql', version: '42.7.2', status: 'pending' },
];

export const reportPreview = {
  title: 'Apollo Payments Gateway Vulnerability Assessment',
  analyst: 'Sarah Mitchell',
  scanDate: 'May 28, 2026 08:42 UTC',
  projectOwner: 'Northwind Financial',
  findings: vulnerabilities.slice(0, 5),
  remainingCount: 13,
};

export const users = [
  {
    name: 'Sarah Mitchell',
    email: 'sarah.mitchell@northwind.com',
    role: 'Admin',
    joined: 'Jan 12, 2025',
    lastActive: 'Today, 08:40 UTC',
    initials: 'SM',
  },
  {
    name: 'Omar Khan',
    email: 'omar.khan@northwind.com',
    role: 'Analyst',
    joined: 'Mar 05, 2025',
    lastActive: 'Today, 07:15 UTC',
    initials: 'OK',
  },
  {
    name: 'Ava Reynolds',
    email: 'ava.reynolds@northwind.com',
    role: 'Developer',
    joined: 'Aug 18, 2024',
    lastActive: 'Yesterday, 22:04 UTC',
    initials: 'AR',
  },
  {
    name: 'Noah Patel',
    email: 'noah.patel@northwind.com',
    role: 'Analyst',
    joined: 'Nov 03, 2024',
    lastActive: 'Today, 06:27 UTC',
    initials: 'NP',
  },
];

export const auditEntries = [
  {
    timestamp: '2026-05-28 08:42:11',
    action: 'SCAN',
    title: 'Scan completed for Apollo Payments Gateway',
    user: 'Sarah Mitchell',
    details: '18 vulnerabilities identified across 14 dependencies; risk score updated to 9.4.',
  },
  {
    timestamp: '2026-05-28 08:38:50',
    action: 'AUTH',
    title: 'Admin sign-in successful',
    user: 'Sarah Mitchell',
    details: 'Multi-factor authentication verified from corporate network address 10.24.4.18.',
  },
  {
    timestamp: '2026-05-27 19:15:22',
    action: 'PROJECTS',
    title: 'Project metadata updated',
    user: 'Omar Khan',
    details: 'Dependency manifest refreshed for Atlas Customer Portal and new scan scheduled.',
  },
  {
    timestamp: '2026-05-27 12:05:04',
    action: 'REPORTS',
    title: 'Executive summary exported',
    user: 'Sarah Mitchell',
    details: 'PDF report generated with 5-page appendix and remediation priorities.',
  },
  {
    timestamp: '2026-05-26 09:41:16',
    action: 'DELETE',
    title: 'Expired scan artifact removed',
    user: 'Ava Reynolds',
    details: 'Retired archive deleted after retention period expired under policy SYS-11.',
  },
];

export const actionPalette = {
  SCAN: { color: '#3b82f6' },
  AUTH: { color: '#22c55e' },
  REPORTS: { color: '#f97316' },
  DELETE: { color: '#ef4444' },
  PROJECTS: { color: '#a855f7' },
  ADMIN: { color: '#64748b' },
};

export const riskMeta = (score) => {
  if (score >= 9) return { label: 'CRITICAL', color: '#ef4444', tone: 'critical' };
  if (score >= 7) return { label: 'HIGH', color: '#f97316', tone: 'high' };
  if (score >= 4) return { label: 'MEDIUM', color: '#eab308', tone: 'medium' };
  return { label: 'LOW', color: '#22c55e', tone: 'low' };
};

export const severityMeta = {
  CRITICAL: { color: '#ef4444' },
  HIGH: { color: '#f97316' },
  MEDIUM: { color: '#eab308' },
  LOW: { color: '#22c55e' },
};