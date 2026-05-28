import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import api from '../../services/api';
import Layout from '../../components/Layout';
import PageHero from '../../components/PageHero';
import LoadingSpinner from '../../components/LoadingSpinner';
import { useToast } from '../../context/ToastContext';
import { getErrorMessage } from '../../utils/getErrorMessage';

const CreateProject = () => {
  const navigate = useNavigate();
  const toast = useToast();
  const [name, setName] = useState('');
  const [description, setDescription] = useState('');
  const [techStack, setTechStack] = useState('');
  const [dependencies, setDependencies] = useState([{ name: '', version: '' }]);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const addDependency = () => {
    setDependencies([...dependencies, { name: '', version: '' }]);
  };

  const removeDependency = (index) => {
    setDependencies(dependencies.filter((_, i) => i !== index));
  };

  const updateDependency = (index, field, value) => {
    const updated = [...dependencies];
    updated[index][field] = value;
    setDependencies(updated);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    try {
      const techStackArray = techStack
        .split(',')
        .map((t) => t.trim())
        .filter(Boolean);

      const { data: project } = await api.post('/api/projects', {
        name,
        description,
        techStack: techStackArray,
      });

      const validDeps = dependencies.filter((d) => d.name && d.version);

      for (const dep of validDeps) {
        await api.post(`/api/projects/${project._id}/dependencies`, {
          name: dep.name,
          version: dep.version,
        });
      }

      toast.success(`Project "${name}" created successfully`);
      navigate('/projects');
    } catch (err) {
      const msg = getErrorMessage(err, 'Failed to create project');
      setError(msg);
      toast.error(msg);
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <Layout>
        <LoadingSpinner message="Creating project..." />
      </Layout>
    );
  }

  return (
    <Layout contentClassName="page__container--narrow">
      <PageHero
        badge="New project"
        title="Create a project"
        subtitle="Define your application and add dependencies to prepare for NVD vulnerability scanning."
      />

      <div className="section-panel section-panel--narrow">
        {error && <div className="alert alert-error">{error}</div>}

        <form onSubmit={handleSubmit} className="form-stack">
          <div className="form-group">
            <label className="form-label" htmlFor="name">
              Project name
            </label>
            <input
              id="name"
              value={name}
              onChange={(e) => setName(e.target.value)}
              required
              className="form-input"
              placeholder="e.g. Acme Platform API"
            />
          </div>
          <div className="form-group">
            <label className="form-label" htmlFor="description">
              Description
            </label>
            <textarea
              id="description"
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              rows={3}
              className="form-textarea"
              placeholder="Brief overview of this project..."
            />
          </div>
          <div className="form-group">
            <label className="form-label" htmlFor="techStack">
              Tech stack
            </label>
            <input
              id="techStack"
              value={techStack}
              onChange={(e) => setTechStack(e.target.value)}
              placeholder="React, Node.js, MongoDB"
              className="form-input"
            />
          </div>

          <div className="form-group">
            <div className="page-header page-header--compact">
              <div className="section-title">Dependencies</div>
              <button type="button" onClick={addDependency} className="btn btn--secondary btn--small">
                + Add
              </button>
            </div>
            <div className="form-stack">
              {dependencies.map((dep, index) => (
                <div key={index} className="form-row">
                  <input
                    placeholder="Package name"
                    value={dep.name}
                    onChange={(e) => updateDependency(index, 'name', e.target.value)}
                    className="form-input"
                  />
                  <input
                    placeholder="Version"
                    value={dep.version}
                    onChange={(e) => updateDependency(index, 'version', e.target.value)}
                    className="form-input"
                  />
                  <div className="form-row__actions">
                    {dependencies.length > 1 ? (
                      <button type="button" onClick={() => removeDependency(index)} className="btn btn--danger btn--small">
                        Remove
                      </button>
                    ) : null}
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="form-actions">
            <button type="submit" className="btn btn--primary">
              Create Project
            </button>
            <button type="button" onClick={() => navigate('/projects')} className="btn btn--secondary">
              Cancel
            </button>
          </div>
        </form>
      </div>
    </Layout>
  );
};

export default CreateProject;
