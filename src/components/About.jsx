import React from 'react';
import '../styles/About.css';

const About = () => {
  return (
    <div className="about-container">
      <h1>About Me</h1>
      <div className="about-content">
        <div className="about-text">
          <h2>Frontend Developer & Portfolio Creator</h2>
          <p>
            I build responsive web applications that highlight projects and skills clearly. This portfolio helps share recent work, technologies used, and live examples.
          </p>

          <h3>What this portfolio includes</h3>
          <ul className="skills-list">
            <li>Landing page with introduction and project call-to-action</li>
            <li>Project list with create, update, and delete support</li>
            <li>Detail views for each project entry</li>
            <li>Route-aware navigation with React Router</li>
            <li>Custom hooks for local storage and fetching data</li>
          </ul>

          <h3>Technologies used</h3>
          <p>
            React, React Router, custom hooks, local storage persistence, and React Testing Library are used to create this portfolio experience.
          </p>
        </div>
      </div>
    </div>
  );
};

export default About;
