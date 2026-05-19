import React from 'react';
import { useNavigate } from 'react-router-dom';
import { createProduct } from '../api/productsApi';
import ProjectForm from './ProjectForm';

const AddProduct = () => {
  const navigate = useNavigate();

  const handleSave = async (product) => {
    await createProduct(product);
    navigate('/products');
  };

  return (
    <div className="form-page">
      <ProjectForm onSave={handleSave} onCancel={() => navigate('/products')} />
    </div>
  );
};

export default AddProduct;
