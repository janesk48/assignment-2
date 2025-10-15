import React, { Component } from 'react';
import './Portfolio.css';

class Portfolio extends Component {
  constructor(props) {
    super(props);
    this.state = {
      projects: [
        {
          project_image: 'https://images.unsplash.com/photo-1504384308090-c894fdcc538d?auto=format&fit=crop&w=800&q=60',
          title: 'Medications Apps',
          description:
            'A website that uses React for front end and MongoDB for backend.',
          technologies: ['React', 'MongoDB'],
          demo: 'https://example.com/demo1',
          source: 'https://github.com/example/med',
        },
        {
          project_image: 'https://images.unsplash.com/photo-1504384308090-c894fdcc538d?auto=format&fit=crop&w=800&q=60',
          title: 'Natural Disaster App',
          description:
            'An application built using React and Mongodb for giving escape routes during natural disaster',
          technologies: ['React', 'html', 'Mongodb', 'Nodejs'],
          demo: 'https://example.com/demo2',
          source: 'https://github.com/example/app',
        },
      ],
    };
  }

  render() {
    return (
      <div className="portfolio-section">
        <h2 className="portfolio-title">My Projects</h2>
        <div className="portfolio-grid">
          {this.state.projects.map((project, index) => (
            <div key={index} className="project-card">
              <img
                src={project.project_image}
                alt={project.title}
                className="project-image"
              />
              <h3 className="project-title">{project.title}</h3>
              <p className="project-description">{project.description}</p>
              <div className="tech-stack">
                {project.technologies.map((tech, i) => (
                  <span key={i} className="tech-item">
                    {tech}
                  </span>
                ))}
              </div>
              <div className="buttons">
                <a
                  href={project.demo}
                  className="project-btn"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Live Demo
                </a>
                <a
                  href={project.source}
                  className="project-btn"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Code
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>
    );
  }
}

export default Portfolio;
