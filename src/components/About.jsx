import React from 'react';
import '../styles/About.css';

const About = () => {
  return (
    <div className="about-container">
      <h1>About Me</h1>
      <div className="about-content">
        <div className="about-text">
          <h2>Welcome to My Portfolio</h2>
          <p>
            I'm a passionate React developer dedicated to creating beautiful, functional web applications. 
            This portfolio showcases my recent projects and technical skills.
          </p>

          <h3>Skills</h3>
          <ul className="skills-list">
            <li>React & React Router</li>
            <li>JavaScript (ES6+)</li>
            <li>CSS & Responsive Design</li>
            <li>Custom Hooks & State Management</li>
            <li>Testing with Jest & React Testing Library</li>
            <li>Git & Version Control</li>
          </ul>

          <h3>Experience</h3>
          <p>
            I have experience building responsive web applications with modern React patterns,
            implementing custom hooks, and ensuring code quality through comprehensive testing.
          </p>
        </div>
      </div>
    </div>
  );
};

export default About;
