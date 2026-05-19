import React, { useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import useLocalStorage from '../hooks/useLocalStorage';
import sampleProducts from '../data/sampleProducts';
import ProjectForm from './ProjectForm';

const EditProduct = () => {
  const { id } = useParams();
  const [products, setProducts] = useLocalStorage('products', sampleProducts);
  const [product, setProduct] = useState(null);
  const navigate = useNavigate();

  useEffect(() => {
    const found = products.find((item) => item.id === Number(id));
    setProduct(found || null);
  }, [id, products]);

  const handleSave = (updatedProduct) => {
    setProducts((current) =>
      current.map((item) =>
        item.id === Number(id) ? { ...item, ...updatedProduct } : item
      )
    );
    navigate(`/products/${id}`);
  };

  if (!product) {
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
