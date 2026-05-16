import React from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import useLocalStorage from '../hooks/useLocalStorage';
import '../styles/ProjectDetail.css';

const ProjectDetail = () => {
  const { id } = useParams();
  const [projects] = useLocalStorage('projects', []);
  const navigate = useNavigate();

  const project = projects.find((item) => item.id === parseInt(id, 10));

  if (!project) {
    return (
      <div className="project-detail-container">
        <h2>Project Details</h2>
        <p>Project not found.</p>
        <Link to="/projects" className="btn btn-primary">
          Back to Projects
        </Link>
      </div>
    );
  }

  return (
    <div className="project-detail-container">
      <Link to="/projects" className="back-link">
        ← Back to Projects
      </Link>

      <div className="project-detail">
        <h1>{project.title}</h1>
        <p className="project-detail-description">{project.description}</p>

        <div className="detail-section">
          <h3>Project Information</h3>
          <p className="tech-list">
            <strong>Technologies:</strong> {project.technologies || 'N/A'}
            <br />
            {project.link && (
              <>
                <strong>Link:</strong> <a href={project.link}>{project.link}</a>
                <br />
              </>
            )}
          </p>
        </div>

        <div className="detail-actions">
          <button
            className="btn btn-info"
            onClick={() => navigate(`/projects/${project.id}/edit`)}
          >
            Edit Project
          </button>
          <button
            className="btn btn-primary"
            onClick={() => navigate('/projects')}
          >
            Back to Projects
          </button>
        </div>
      </div>
    </div>
  );
};

export default ProjectDetail;
