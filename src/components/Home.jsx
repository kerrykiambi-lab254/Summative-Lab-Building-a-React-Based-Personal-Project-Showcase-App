import React from 'react';
import { Link } from 'react-router-dom';
import '../styles/Home.css';

const Home = () => {
  return (
    <div className="home-container">
      <div className="hero-section">
        <h1 className="hero-title">Welcome to My Portfolio</h1>
        <p className="hero-subtitle">Showcase your amazing projects</p>
        <div className="hero-buttons">
          <Link to="/projects" className="btn btn-primary">
            View My Projects
          </Link>
          <Link to="/about" className="btn btn-secondary">
            Learn About Me
          </Link>
        </div>
      </div>

      <div className="features-section">
        <div className="feature-card">
          <h3>📱 Responsive</h3>
          <p>Works seamlessly on all devices</p>
        </div>
        <div className="feature-card">
          <h3>⚡ Fast</h3>
          <p>Optimized performance</p>
        </div>
        <div className="feature-card">
          <h3>✨ Modern</h3>
          <p>Built with latest technologies</p>
        </div>
      </div>
    </div>
  );
};

export default Home;
