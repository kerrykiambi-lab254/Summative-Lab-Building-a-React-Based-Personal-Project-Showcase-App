import React from 'react';
import { useNavigate } from 'react-router-dom';
import useLocalStorage from '../hooks/useLocalStorage';
import sampleProducts from '../data/sampleProducts';
import ProjectForm from './ProjectForm';

const AddProduct = () => {
  const navigate = useNavigate();
  const [products, setProducts] = useLocalStorage('products', sampleProducts);

  const handleSave = (product) => {
    setProducts((current) => [
      ...current,
      {
        id: current.length > 0 ? Math.max(...current.map((item) => item.id)) + 1 : 1,
        ...product,
      },
    ]);

    navigate('/products');
  };

  return (
    <div className="form-page">
      <ProjectForm onSave={handleSave} onCancel={() => navigate('/products')} />
    </div>
  );
};

export default AddProduct;
