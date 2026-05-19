import { useState, useEffect } from 'react';
import '../styles/ProjectForm.css';

/**
 * ProjectForm Component - Product Form Handler
 *
 * Reusable form component for creating and editing products.
 * Uses controlled components with React state for form handling.
 */
const ProjectForm = ({ product, onSave, onCancel }) => {
  const [formData, setFormData] = useState({
    name: '',
    description: '',
    category: '',
    price: '',
    stock: '',
    sku: '',
  });

  useEffect(() => {
    if (product) {
      // eslint-disable-next-line react-hooks/set-state-in-effect
      setFormData({
        name: product.name || '',
        description: product.description || '',
        category: product.category || '',
        price: product.price || '',
        stock: product.stock || '',
        sku: product.sku || '',
      });
    } else {
      setFormData({
        name: '',
        description: '',
        category: '',
        price: '',
        stock: '',
        sku: '',
      });
    }
  }, [product]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!formData.name.trim() || !formData.description.trim()) {
      alert('Please fill in all required fields.');
      return;
    }

    onSave({
      name: formData.name.trim(),
      description: formData.description.trim(),
      category: formData.category.trim(),
      price: parseFloat(formData.price) || 0,
      stock: parseInt(formData.stock, 10) || 0,
      sku: formData.sku.trim(),
    });

    if (!product) {
      setFormData({
        name: '',
        description: '',
        category: '',
        price: '',
        stock: '',
        sku: '',
      });
    }
  };

  return (
    <form className="project-form" onSubmit={handleSubmit}>
      <h2>{product?.id ? 'Edit Product' : 'Add New Product'}</h2>

      <div className="form-group">
        <label htmlFor="name">Product Name *</label>
        <input
          id="name"
          type="text"
          name="name"
          value={formData.name}
          onChange={handleChange}
          placeholder="Enter product name"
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
          placeholder="Describe the product"
          rows="4"
          required
        />
      </div>

      <div className="form-group">
        <label htmlFor="category">Category</label>
        <input
          id="category"
          type="text"
          name="category"
          value={formData.category}
          onChange={handleChange}
          placeholder="e.g., Electronics, Home, Audio"
        />
      </div>

      <div className="form-group">
        <label htmlFor="price">Price ($)</label>
        <input
          id="price"
          type="number"
          name="price"
          value={formData.price}
          onChange={handleChange}
          placeholder="0.00"
          step="0.01"
          min="0"
        />
      </div>

      <div className="form-group">
        <label htmlFor="stock">Stock Quantity</label>
        <input
          id="stock"
          type="number"
          name="stock"
          value={formData.stock}
          onChange={handleChange}
          placeholder="0"
          min="0"
        />
      </div>

      <div className="form-group">
        <label htmlFor="sku">SKU</label>
        <input
          id="sku"
          type="text"
          name="sku"
          value={formData.sku}
          onChange={handleChange}
          placeholder="e.g., TH-100"
        />
      </div>

      <div className="form-actions">
        <button type="submit" className="btn btn-primary">
          {product?.id ? 'Update Product' : 'Create Product'}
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
