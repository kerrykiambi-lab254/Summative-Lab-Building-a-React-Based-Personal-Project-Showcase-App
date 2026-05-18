import React, { useState, useEffect } from 'react';
import '../styles/ProjectForm.css';

/**
 * ProjectForm Component - Product Form Handler
 * 
 * Reusable form component for creating and editing projects/products.
 * Uses controlled components with React state for form handling.
 * Includes validation for required fields.
 * 
 * @param {object} project - Existing project object (if editing), null for new project
 * @param {function} onSave - Callback function when form is submitted
 * @param {function} onCancel - Callback function when form is cancelled
 */
const ProjectForm = ({ project, onSave, onCancel }) => {
  // Form data state with controlled inputs
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    technologies: '',
    link: '',
  });

  /**
   * useEffect: Populates form fields when editing an existing project
   * Clears form when creating a new project (project === null)
   * Dependency on 'project' ensures form updates when a different project is selected
   */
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

  /**
   * Handles form input changes using event delegation
   * Updates the corresponding field in formData state
   * @param {object} e - Event object from input change
   */
  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  /**
   * Form submission handler
   * - Prevents default form submission
   * - Validates required fields (title and description)
   * - Trims whitespace from all fields
   * - Calls onSave callback with cleaned form data
   * - Resets form if creating new project
   * @param {object} e - Form submission event
   */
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
