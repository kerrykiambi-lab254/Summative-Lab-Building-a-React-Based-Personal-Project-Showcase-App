import React from 'react';
import { useNavigate } from 'react-router-dom';
import useLocalStorage from '../hooks/useLocalStorage';
import ProjectForm from './ProjectForm';

const AddProduct = () => {
  const [projects, setProjects] = useLocalStorage('projects', []);
  const navigate = useNavigate();

  const handleSave = (project) => {
    const newProject = {
      ...project,
      id: Date.now(),
    };

    setProjects([...projects, newProject]);
    navigate('/projects');
  };

  return (
    <div className="form-page">
      <ProjectForm onSave={handleSave} onCancel={() => navigate('/projects')} />
    </div>
  );
};

export default AddProduct;
