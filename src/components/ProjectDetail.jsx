import React from 'react';
import { useNavigate, useParams, Link } from 'react-router-dom';
import useFetch from '../hooks/useFetch';
import '../styles/ProjectDetail.css';

const ProjectDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { data: product, loading, error } = useFetch(`/api/products/${id}`);

  if (loading) {
    return (
      <div className="project-detail-container">
        <h2>Product Details</h2>
        <p>Loading product details...</p>
      </div>
    );
  }

  if (error || !product) {
    return (
      <div className="project-detail-container">
        <h2>Product Details</h2>
        <p>Product not found.</p>
        <Link to="/products" className="btn btn-primary">
          Back to Products
        </Link>
      </div>
    );
  }

  return (
    <div className="project-detail-container">
      <Link to="/products" className="back-link">
        ← Back to Products
      </Link>

      <div className="project-detail">
        <h1>{product.name}</h1>
        <p className="project-detail-description">{product.description}</p>

        <div className="detail-section">
          <h3>Product Information</h3>
          <p className="tech-list">
            <strong>Category:</strong> {product.category || 'N/A'}
            <br />
            <strong>Price:</strong> ${product.price?.toFixed(2) || '0.00'}
            <br />
            <strong>Stock:</strong> {product.stock || 0}
            <br />
            <strong>SKU:</strong> {product.sku || 'N/A'}
          </p>
        </div>

        <div className="detail-actions">
          <button
            className="btn btn-info"
            onClick={() => navigate(`/products/${product.id}/edit`)}
          >
            Edit Product
          </button>
          <button
            className="btn btn-primary"
            onClick={() => navigate('/products')}
          >
            Back to Products
          </button>
        </div>
      </div>
    </div>
  );
};

export default ProjectDetail;
