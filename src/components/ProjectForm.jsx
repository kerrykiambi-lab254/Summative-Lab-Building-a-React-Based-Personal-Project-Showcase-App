import React, { useState, useEffect } from 'react';
import '../styles/ProjectForm.css';

const ProjectForm = ({ project, onSave, onCancel }) => {
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    technologies: '',
    link: '',
  });

  useEffect(() => {
    if (project) {
      setFormData({
        title: project.title || '',
        description: project.description || '',
        technologies: project.technologies || '',
        link: project.link || '',
      });
    } else {
      setFormData({ title: '', description: '', technologies: '', link: '' });
    }
  }, [project]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.title.trim() || !formData.description.trim()) {
      alert('Please fill in all required fields.');
      return;
    }

    onSave({
      title: formData.title.trim(),
      description: formData.description.trim(),
      technologies: formData.technologies.trim(),
      link: formData.link.trim(),
    });

    if (!project) {
      setFormData({ title: '', description: '', technologies: '', link: '' });
    }
  };

  return (
    <form className="project-form" onSubmit={handleSubmit}>
      <h2>{project?.id ? 'Edit Project' : 'Add New Project'}</h2>

      <div className="form-group">
        <label htmlFor="title">Project Title *</label>
        <input
          id="title"
          type="text"
          name="title"
          value={formData.title}
          onChange={handleChange}
          placeholder="Enter project title"
          required
        />
      </div>

      <div className="form-group">
        <label htmlFor="description">Description *</label>
        <textarea
          id="description"
          name="description"
          value={formData.description}
          onChange={handleChange}
          placeholder="Describe the project"
          rows="4"
          required
        />
      </div>

      <div className="form-group">
        <label htmlFor="technologies">Technologies</label>
        <input
          id="technologies"
          type="text"
          name="technologies"
          value={formData.technologies}
          onChange={handleChange}
          placeholder="React, Node, CSS"
        />
      </div>

      <div className="form-group">
        <label htmlFor="link">Project Link</label>
        <input
          id="link"
          type="url"
          name="link"
          value={formData.link}
          onChange={handleChange}
          placeholder="https://example.com"
        />
      </div>

      <div className="form-actions">
        <button type="submit" className="btn btn-primary">
          {project?.id ? 'Update Project' : 'Create Project'}
        </button>
        {onCancel && (
          <button type="button" className="btn btn-secondary" onClick={onCancel}>
            Cancel
          </button>
        )}
      </div>
    </form>
  );
};

export default ProjectForm;
