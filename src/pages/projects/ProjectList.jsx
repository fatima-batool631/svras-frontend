import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import api from '../../services/api';
import Layout from '../../components/Layout';
import PageHero from '../../components/PageHero';
import LoadingSpinner from '../../components/LoadingSpinner';
import { getErrorMessage } from '../../utils/getErrorMessage';

const ProjectList = () => {
  const [projects, setProjects] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const fetchProjects = async () => {
      try {
        const { data } = await api.get('/api/projects');
        setProjects(data);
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
      <Layout>
        <LoadingSpinner message="Loading projects..." />
      </Layout>
    );
  }

  return (
    <Layout>
      <PageHero
        badge="Workspace"
        title="Your projects"
        subtitle="Manage applications, track dependencies, and run vulnerability scans from one secure hub."
      >
        <Link to="/projects/new" className="btn btn-accent">
          + New Project
        </Link>
      </PageHero>

      {error && <div className="alert alert-error">{error}</div>}

      {!error && projects.length === 0 ? (
        <div className="empty-state">
          <p>No projects yet. Create your first project to begin scanning.</p>
          <Link to="/projects/new" className="btn btn-primary">
            Create Project
          </Link>
        </div>
      ) : (
        <div className="card-grid">
          {projects.map((project) => (
            <article key={project._id} className="card">
              <h2 className="card-title">{project.name}</h2>
              <p className="card-meta">
                {project.techStack?.length > 0
                  ? project.techStack.map((t) => (
                      <span key={t} className="tag">
                        {t}
                      </span>
                    ))
                  : 'No tech stack defined'}
              </p>
              <p className="card-meta">
                Created {new Date(project.createdAt).toLocaleDateString()}
              </p>
              <div className="card-actions">
                <Link to={`/projects/${project._id}`} className="btn btn-secondary btn-sm">
                  View
                </Link>
                <Link to={`/scan/${project._id}`} className="btn btn-primary btn-sm">
                  Scan
                </Link>
              </div>
            </article>
          ))}
        </div>
      )}
    </Layout>
  );
};

export default ProjectList;
