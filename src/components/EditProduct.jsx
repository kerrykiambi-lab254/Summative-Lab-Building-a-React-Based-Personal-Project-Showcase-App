import React from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import useLocalStorage from '../hooks/useLocalStorage';
import ProjectForm from './ProjectForm';

const EditProduct = () => {
  const { id } = useParams();
  const [projects, setProjects] = useLocalStorage('projects', []);
  const navigate = useNavigate();

  const project = projects.find((item) => item.id === parseInt(id, 10));

  const handleSave = (updatedProject) => {
    setProjects(
      projects.map((item) =>
        item.id === project.id ? { ...item, ...updatedProject } : item
      )
    );
    navigate(`/projects/${project.id}`);
  };

  if (!project) {
    return (
      <div className="projects-container">
        <div className="empty-state">
          <p>Project not found.</p>
          <button className="btn btn-primary" onClick={() => navigate('/projects')}>
            Back to Projects
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="form-wrapper">
      <ProjectForm
        project={project}
        onSave={handleSave}
        onCancel={() => navigate(`/projects/${project.id}`)}
      />
    </div>
  );
};

export default EditProduct;
