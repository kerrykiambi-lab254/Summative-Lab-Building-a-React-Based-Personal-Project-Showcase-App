import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import useLocalStorage from '../hooks/useLocalStorage';
import ProjectForm from './ProjectForm';
import '../styles/ProjectList.css';

const ProjectList = () => {
  const [projects, setProjects] = useLocalStorage('projects', []);
  const [showForm, setShowForm] = useState(false);
  const [editingProject, setEditingProject] = useState(null);

  const handleAddProject = (formData) => {
    const newProject = {
      ...formData,
      id: editingProject?.id || Date.now(),
    };

    if (editingProject) {
      setProjects(projects.map((p) => (p.id === editingProject.id ? newProject : p)));
      setEditingProject(null);
    } else {
      setProjects([...projects, newProject]);
    }

    setShowForm(false);
  };

  const handleDeleteProject = (id) => {
    if (confirm('Are you sure you want to delete this project?')) {
      setProjects(projects.filter((p) => p.id !== id));
    }
  };

  const handleEditProject = (project) => {
    setEditingProject(project);
    setShowForm(true);
  };

  const handleCancel = () => {
    setShowForm(false);
    setEditingProject(null);
  };

  return (
    <div className="projects-container">
      <div className="projects-header">
        <h1>My Projects</h1>
        <div className="projects-header-actions">
          <button
            className="btn btn-primary"
            onClick={() => setShowForm(!showForm)}
          >
            {showForm ? 'Hide Form' : '➕ Add New Project'}
          </button>

          <button
            className="btn btn-secondary"
            onClick={async () => {
              try {
                const res = await fetch('https://api.github.com/users/kerrykiambi-lab254/repos');
                if (!res.ok) throw new Error('Failed to fetch GitHub repos');
                const data = await res.json();
                const imported = data.map((r) => ({
                  id: `gh-${r.id}`,
                  title: r.name,
                  description: r.description || 'No description',
                  technologies: r.language || '',
                  url: r.html_url,
                }));
                setProjects((prev) => {
                  // Avoid duplicating repos already present
                  const existingIds = new Set(prev.map((p) => p.id));
                  const merged = [...prev];
                  imported.forEach((imp) => {
                    if (!existingIds.has(imp.id)) merged.push(imp);
                  });
                  return merged;
                });
              } catch (err) {
                // eslint-disable-next-line no-console
                console.error(err);
                alert('Could not import GitHub projects. Check console for details.');
              }
            }}
          >
            Import from GitHub
          </button>
        </div>
      </div>

      {showForm && (
        <div className="form-wrapper">
          <ProjectForm
            project={editingProject}
            onSave={handleAddProject}
            onCancel={handleCancel}
          />
        </div>
      )}

      {projects.length === 0 ? (
        <div className="empty-state">
          <p>No projects yet. Create one to get started!</p>
        </div>
      ) : (
        <div className="projects-grid">
          {projects.map((project) => (
            <div key={project.id} className="project-card">
              <h3>{project.title}</h3>
              <p className="project-description">{project.description}</p>
              {project.technologies && (
                <p className="project-tech">
                  <strong>Tech:</strong> {project.technologies}
                </p>
              )}
              <div className="project-actions">
                <Link
                  to={`/projects/${project.id}`}
                  className="btn btn-info"
                >
                  View
                </Link>
                <button
                  className="btn btn-edit"
                  onClick={() => handleEditProject(project)}
                >
                  Edit
                </button>
                <button
                  className="btn btn-delete"
                  onClick={() => handleDeleteProject(project.id)}
                >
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
