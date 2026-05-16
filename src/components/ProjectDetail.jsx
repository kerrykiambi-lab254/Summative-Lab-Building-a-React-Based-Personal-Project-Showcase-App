import React from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import useLocalStorage from '../hooks/useLocalStorage';
import '../styles/ProjectDetail.css';

const ProjectDetail = () => {
  const { id } = useParams();
  const [projects] = useLocalStorage('projects', []);
  const navigate = useNavigate();

  const project = projects.find((p) => p.id === parseInt(id));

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

        {project.technologies && (
          <div className="detail-section">
            <h3>Technologies Used</h3>
            <p className="tech-list">{project.technologies}</p>
          </div>
        )}

        {project.link && (
          <div className="detail-section">
            <h3>Project Link</h3>
            <a
              href={project.link}
              target="_blank"
              rel="noopener noreferrer"
              className="project-link"
            >
              Visit Project →
            </a>
          </div>
        )}

        <div className="detail-actions">
          <button
            className="btn btn-info"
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
