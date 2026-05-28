import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import api from '../../services/api';
import Layout from '../../components/Layout';
import PageHero from '../../components/PageHero';
import LoadingSpinner from '../../components/LoadingSpinner';
import { getErrorMessage } from '../../utils/getErrorMessage';

const ProjectDetail = () => {
  const { id } = useParams();
  const [project, setProject] = useState(null);
  const [dependencies, setDependencies] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [projectsRes, depsRes] = await Promise.all([
          api.get('/api/projects'),
          api.get(`/api/projects/${id}/dependencies`),
        ]);
        const found = projectsRes.data.find((p) => p._id === id);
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
  }, [id]);

  if (loading) {
    return (
      <Layout>
        <LoadingSpinner message="Loading project..." />
      </Layout>
    );
  }

  if (error || !project) {
    return (
      <Layout>
        <div className="alert alert-error">{error || 'Project not found'}</div>
        <Link to="/projects" className="btn btn-secondary" style={{ marginTop: '1rem' }}>
          Back to projects
        </Link>
      </Layout>
    );
  }

  return (
    <Layout>
      <PageHero
        badge="Project"
        title={project.name}
        subtitle={project.description || 'No description provided.'}
      >
        <Link to={`/scan/${id}`} className="btn btn-accent">
          Run Scan
        </Link>
      </PageHero>

      {project.techStack?.length > 0 && (
        <div style={{ marginBottom: '1.5rem' }}>
          {project.techStack.map((t) => (
            <span key={t} className="tag">
              {t}
            </span>
          ))}
        </div>
      )}

      <div className="section-panel">
        <h2 className="dependency-section-title">Dependencies</h2>
        {dependencies.length === 0 ? (
          <p className="empty-text">No dependencies added yet.</p>
        ) : (
          <ul className="dependency-list">
            {dependencies.map((dep) => (
              <li key={dep._id} className="dependency-item">
                <strong>{dep.name}</strong> @ {dep.version}
              </li>
            ))}
          </ul>
        )}
      </div>
    </Layout>
  );
};

export default ProjectDetail;
