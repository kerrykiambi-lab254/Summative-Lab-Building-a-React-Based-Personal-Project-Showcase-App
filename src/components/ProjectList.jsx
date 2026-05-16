import React, { useMemo, useState } from 'react';
import useLocalStorage from '../hooks/useLocalStorage';
import ProjectForm from './ProjectForm';
import '../styles/ProjectList.css';

const ProjectList = () => {
  const [projects, setProjects] = useLocalStorage('projects', []);
  const [query, setQuery] = useState('');
  const [showForm, setShowForm] = useState(false);
  const [activeProject, setActiveProject] = useState(null);

  const filteredProjects = useMemo(() => {
    const normalized = query.trim().toLowerCase();
    if (!normalized) return projects;

    return projects.filter((project) =>
      project.title.toLowerCase().includes(normalized) ||
      project.description.toLowerCase().includes(normalized) ||
      project.technologies.toLowerCase().includes(normalized)
    );
  }, [projects, query]);

  const openNewProjectForm = () => {
    setActiveProject(null);
    setShowForm(true);
  };

  const openEditForm = (project) => {
    setActiveProject(project);
    setShowForm(true);
  };

  const handleCancel = () => {
    setActiveProject(null);
    setShowForm(false);
  };

  const handleSave = (projectData) => {
    if (activeProject) {
      setProjects(
        projects.map((project) =>
          project.id === activeProject.id ? { ...project, ...projectData } : project
        )
      );
    } else {
      setProjects([...projects, { ...projectData, id: Date.now() }]);
    }

    setActiveProject(null);
    setShowForm(false);
  };

  const handleDeleteProject = (id) => {
    if (window.confirm('Delete this project?')) {
      setProjects(projects.filter((project) => project.id !== id));
    }
  };

  return (
    <div className="projects-container">
      <div className="projects-header">
        <div>
          <h1>My Projects</h1>
          <p>Manage and share your portfolio projects in a simple showcase.</p>
        </div>
        <div className="products-actions">
          <button className="btn btn-primary" onClick={openNewProjectForm}>
            ➕ Add New Project
          </button>
        </div>
      </div>

      {showForm && (
        <div className="form-wrapper">
          <ProjectForm
            project={activeProject}
            onSave={handleSave}
            onCancel={handleCancel}
          />
        </div>
      )}

      {!showForm && (
        <div className="search-bar">
          <input
            className="search-input"
            type="search"
            placeholder="Search projects by title, description, or technologies..."
            value={query}
            onChange={(e) => setQuery(e.target.value)}
          />
        </div>
      )}

      {!showForm && projects.length === 0 && (
        <div className="empty-state">
          <p>No projects yet</p>
        </div>
      )}

      {!showForm && projects.length > 0 && filteredProjects.length === 0 && (
        <div className="empty-state">
          <p>No projects matched your search. Try another keyword.</p>
        </div>
      )}

      {!showForm && filteredProjects.length > 0 && (
        <div className="projects-grid">
          {filteredProjects.map((project) => (
            <div key={project.id} className="project-card">
              <h3>{project.title}</h3>
              <p className="project-description">{project.description}</p>
              <p className="project-tech">
                <strong>Technologies:</strong> {project.technologies || 'N/A'}
              </p>
              {project.link && (
                <p className="project-tech">
                  <strong>Link:</strong> <a href={project.link}>{project.link}</a>
                </p>
              )}
              <div className="project-actions">
                <button className="btn btn-edit" onClick={() => openEditForm(project)}>
                  Edit
                </button>
                <button className="btn btn-delete" onClick={() => handleDeleteProject(project.id)}>
                  Delete
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default ProjectList;
