import React from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import useFetch from '../hooks/useFetch';
import { updateProduct } from '../api/productsApi';
import ProjectForm from './ProjectForm';

const EditProduct = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { data: product, loading, error } = useFetch(`/api/products/${id}`);

  const handleSave = async (updatedProduct) => {
    await updateProduct(id, updatedProduct);
    navigate(`/products/${id}`);
  };

  if (loading) {
    return (
      <div className="projects-container">
        <div className="projects-header">
          <h1>Edit Product</h1>
          <p>Loading product details...</p>
        </div>
      </div>
    );
  }

  if (error || !product) {
    return (
      <div className="projects-container">
        <div className="empty-state">
          <p>Product not found or could not be loaded.</p>
          <button className="btn btn-primary" onClick={() => navigate('/products')}>
            Back to Products
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="form-wrapper">
      <ProjectForm
        product={product}
        onSave={handleSave}
        onCancel={() => navigate(`/products/${id}`)}
      />
    </div>
  );
};

export default EditProduct;
