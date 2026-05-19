import React, { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import useLocalStorage from '../hooks/useLocalStorage';
import useFetch from '../hooks/useFetch';
import ProjectForm from './ProjectForm';
import {
  createProduct,
  updateProduct,
  deleteProduct,
} from '../api/productsApi';
import '../styles/ProjectList.css';

const ProjectList = () => {
  const [query, setQuery] = useLocalStorage('productSearchQuery', '');
  const [showForm, setShowForm] = useState(false);
  const [activeProduct, setActiveProduct] = useState(null);
  const [refreshKey, setRefreshKey] = useState(0);
  const { data: products = [], loading, error } = useFetch(
    `/api/products?refresh=${refreshKey}`
  );

  const filteredProducts = useMemo(() => {
    const normalized = query.trim().toLowerCase();
    if (!normalized) return products;

    return products.filter((product) =>
      product.name.toLowerCase().includes(normalized) ||
      product.description.toLowerCase().includes(normalized) ||
      (product.category && product.category.toLowerCase().includes(normalized))
    );
  }, [products, query]);

  const openNewProductForm = () => {
    setActiveProduct(null);
    setShowForm(true);
  };

  const openEditForm = (product) => {
    setActiveProduct(product);
    setShowForm(true);
  };

  const handleCancel = () => {
    setActiveProduct(null);
    setShowForm(false);
  };

  const handleSave = async (productData) => {
    if (activeProduct) {
      await updateProduct(activeProduct.id, productData);
    } else {
      await createProduct(productData);
    }

    setActiveProduct(null);
    setShowForm(false);
    setRefreshKey((current) => current + 1);
  };

  const handleDeleteProduct = async (id) => {
    if (!window.confirm('Delete this product?')) {
      return;
    }

    await deleteProduct(id);
    setRefreshKey((current) => current + 1);
  };

  if (loading) {
    return (
      <div className="projects-container">
        <div className="projects-header">
          <h1>Product Catalog</h1>
          <p>Loading products...</p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="projects-container">
        <div className="projects-header">
          <h1>Product Catalog</h1>
          <p className="error-message">Unable to load products: {error}</p>
        </div>
      </div>
    );
  }

  return (
    <div className="projects-container">
      <div className="projects-header">
        <div>
          <h1>Product Catalog</h1>
          <p>Manage your products with full CRUD operations.</p>
        </div>
        <div className="products-actions">
          <button className="btn btn-primary" onClick={openNewProductForm}>
            ➕ Add New Product
          </button>
        </div>
      </div>

      {showForm && (
        <div className="form-wrapper">
          <ProjectForm
            product={activeProduct}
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
            placeholder="Search products by name, description, or category..."
            value={query}
            onChange={(e) => setQuery(e.target.value)}
          />
        </div>
      )}

      {!showForm && products.length === 0 && (
        <div className="empty-state">
          <p>No products yet</p>
        </div>
      )}

      {!showForm && products.length > 0 && filteredProducts.length === 0 && (
        <div className="empty-state">
          <p>No products matched your search. Try another keyword.</p>
        </div>
      )}

      {!showForm && filteredProducts.length > 0 && (
        <div className="projects-grid">
          {filteredProducts.map((product) => (
            <div key={product.id} className="project-card">
              <h3>{product.name}</h3>
              <p className="project-description">{product.description}</p>
              <p className="project-tech">
                <strong>Category:</strong> {product.category || 'N/A'}<br />
                <strong>Price:</strong> ${product.price?.toFixed(2) || '0.00'}<br />
                <strong>Stock:</strong> {product.stock || 0}
              </p>
              <div className="project-actions">
                <Link className="btn btn-info" to={`/products/${product.id}`}>
                  View
                </Link>
                <button className="btn btn-edit" onClick={() => openEditForm(product)}>
                  Edit
                </button>
                <button className="btn btn-delete" onClick={() => handleDeleteProduct(product.id)}>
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
