import React from 'react';
import { Link } from 'react-router-dom';
import '../styles/Home.css';

const Home = () => {
  return (
    <section className="hero-section">
      <div className="hero-copy">
        <p className="eyebrow">Portfolio Showcase</p>
        <h1>Welcome to My Portfolio</h1>
        <p className="hero-description">
          Explore my web projects, read case studies, and review the portfolio showcase crafted with React and client-side routing.
        </p>
        <div className="hero-buttons">
          <Link to="/projects" className="btn btn-primary">
            View Projects
          </Link>
          <Link to="/projects/new" className="btn btn-secondary">
            Add Project
          </Link>
        </div>
      </div>
      <div className="hero-visual">
        <div className="hero-card">
          <h3>Organize your work</h3>
          <p>Keep your portfolio projects up to date with a clean showcase layout.</p>
        </div>
        <div className="hero-card hero-card-accent">
          <h3>Track every project</h3>
          <p>Update project details, links, and technologies for each item in your showcase.</p>
        </div>
      </div>
    </section>
  );
};

export default Home;
