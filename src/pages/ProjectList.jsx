import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import api from '../services/api';
import Layout from '../components/Layout';
import PageHero from '../components/PageHero';
import LoadingSpinner from '../components/LoadingSpinner';
import StatCard from '../components/StatCard';
import ProjectCard from '../components/ProjectCard';
import { getErrorMessage } from '../utils/getErrorMessage';
import { ChartPieIcon, ScanIcon, ShieldAlertIcon, DatabaseIcon } from '../components/Icons';
import { useAuth } from '../context/AuthContext';
import { canCreateProject, canRunScans } from '../utils/roles';

const ProjectList = () => {
  const { user } = useAuth();
  const [projects, setProjects] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const fetchProjects = async () => {
      try {
        const { data } = await api.get('/api/projects');

        const enrichedProjects = await Promise.all(
          data.map(async (project) => {
            const [dependenciesRes, historyRes] = await Promise.all([
              api.get(`/api/projects/${project._id}/dependencies`),
              api.get(`/api/scan/history/${project._id}`),
            ]);

            const latestScan = historyRes.data?.[0] || null;

            return {
              ...project,
              dependencyCount: dependenciesRes.data.length,
              latestScan,
              riskScore: latestScan?.riskScore ?? 0,
            };
          })
        );

        setProjects(enrichedProjects);
      } catch (err) {
        setError(getErrorMessage(err, 'Failed to load projects'));
      } finally {
        setLoading(false);
      }
    };

    fetchProjects();
  }, []);

  if (loading) {
    return (
      <Layout title="My Projects" breadcrumb="Security Platform / Projects">
        <LoadingSpinner message="Loading projects..." />
      </Layout>
    );
  }

  const totalProjects = projects.length;
  const totalDependencies = projects.reduce((sum, project) => sum + (project.dependencyCount || 0), 0);
  const scannedProjects = projects.filter((project) => project.latestScan).length;
  const averageRisk = scannedProjects
    ? projects
        .filter((project) => project.latestScan)
        .reduce((sum, project) => sum + (project.latestScan?.riskScore || 0), 0) / scannedProjects
    : 0;

  const stats = [
    {
      label: 'Projects',
      value: totalProjects,
      trend: 'Live workspace inventory',
      icon: ChartPieIcon,
      accent: 'blue',
    },
    {
      label: 'Dependencies',
      value: totalDependencies,
      trend: 'Tracked package count',
      icon: DatabaseIcon,
      accent: 'orange',
    },
    {
      label: 'Scanned',
      value: scannedProjects,
      trend: 'Projects with scan history',
      icon: ScanIcon,
      accent: 'green',
    },
    {
      label: 'Avg risk',
      value: averageRisk ? averageRisk.toFixed(1) : '0.0',
      trend: 'Latest scan average',
      icon: ShieldAlertIcon,
      accent: averageRisk >= 7 ? 'red' : 'blue',
    },
  ];

  return (
    <Layout title="My Projects" breadcrumb="Security Platform / Projects">
      <PageHero
        badge="Workspace"
        title="Your projects"
        subtitle="Manage applications, track dependencies, and run vulnerability scans from one secure hub."
      >
        {canCreateProject(user) ? (
          <Link to="/projects/new" className="btn btn--primary">
            + New Project
          </Link>
        ) : null}
      </PageHero>

      {error && <div className="alert alert-error">{error}</div>}

      {!error && (
        <section className="stat-grid stat-grid--four">
          {stats.map((item) => (
            <StatCard key={item.label} {...item} />
          ))}
        </section>
      )}

      {!error && projects.length === 0 ? (
        <div className="empty-state">
          <p>No projects yet. Create your first project to begin scanning.</p>
          {canCreateProject(user) ? (
            <Link to="/projects/new" className="btn btn-primary">
              Create Project
            </Link>
          ) : null}
        </div>
      ) : (
        <section className="project-grid">
          {projects.map((project) => (
            <ProjectCard key={project._id} project={project} canScan={canRunScans(user)} />
          ))}
        </section>
      )}
    </Layout>
  );
};

export default ProjectList;
