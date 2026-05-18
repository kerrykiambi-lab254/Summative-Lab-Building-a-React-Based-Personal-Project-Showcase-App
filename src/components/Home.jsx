import React from 'react';
import { Link } from 'react-router-dom';
import '../styles/Home.css';

/**
 * Home Component - Landing Page
 * Displays the e-commerce administrator portal overview and main feature highlights.
 * Provides quick navigation to the products listing and form for adding new products.
 */
const Home = () => {
  return (
    <section className="hero-section">
      <div className="hero-copy">
        <p className="eyebrow">E-Commerce Admin Portal</p>
        <h1>Welcome to My Portfolio</h1>
        <p className="hero-description">
          Manage an e-commerce product catalog with a modern React-based administrator portal. 
          Create, read, update, and delete products with real-time search functionality, 
          persistent data storage, and responsive design.
        </p>
        
        <h2 style={{ marginTop: '1.5rem', fontSize: '1.3rem', marginBottom: '1rem' }}>The Scenario</h2>
        <p style={{ marginBottom: '0.5rem' }}>
          <strong>Your Mission:</strong> Build an administrator portal for an e-commerce website featuring:
        </p>
        <ul style={{ marginBottom: '1.5rem', marginLeft: '1.5rem', lineHeight: '1.8' }}>
          <li>📄 A landing page describing the site and features</li>
          <li>➕ A form page to add new products to the catalog</li>
          <li>📦 A product detail page displaying individual product information</li>
          <li>✏️ Functionality to modify product values such as price and stock</li>
          <li>🔍 Dynamic search functionality to quickly find products</li>
          <li>📱 Responsive design optimized for all screen sizes</li>
        </ul>
        
        <h2 style={{ fontSize: '1.3rem', marginBottom: '1rem' }}>Key Technologies</h2>
        <ul style={{ marginBottom: '1.5rem', marginLeft: '1.5rem', lineHeight: '1.8' }}>
          <li>⚛️ <strong>React Hooks:</strong> useState, useEffect, useMemo for advanced state management</li>
          <li>🔀 <strong>Client-Side Routing:</strong> React Router for navigation between pages</li>
          <li>💾 <strong>Persistent Data:</strong> Custom hooks (useLocalStorage, useFetch) for data persistence</li>
          <li>🧪 <strong>Comprehensive Testing:</strong> Jest and React Testing Library</li>
        </ul>
        
        <div className="hero-buttons">
          <Link to="/projects" className="btn btn-primary">
            View Products
          </Link>
          <Link to="/projects/new" className="btn btn-secondary">
            Add New Product
          </Link>
        </div>
      </div>
      <div className="hero-visual">
        <div className="hero-card">
          <h3>📊 Manage Products</h3>
          <p>View all products in your catalog with detailed information and real-time updates.</p>
        </div>
        <div className="hero-card hero-card-accent">
          <h3>🔍 Search & Filter</h3>
          <p>Dynamically search products by name, description, or category for quick access.</p>
        </div>
        <div className="hero-card" style={{ marginTop: '1rem' }}>
          <h3>💡 Full CRUD Operations</h3>
          <p>Create new products, read existing data, update values, and delete items as needed.</p>
        </div>
      </div>
    </section>
  );
};

export default Home;
