import { Component } from 'react';
import './About.css';

class About extends Component {
  render() {
    return (
      <div className="about-section">
        <div className="about-container">
          {}
          <img
            src="https://images.unsplash.com/photo-1504384308090-c894fdcc538d?auto=format&fit=crop&w=800&q=60"
            alt="Profile"
            className="about-image"
          />

          {}
          <div className="about-text">
            <h2>About Me</h2>
            <p>
              I’m a Computer Science student interested in project management,
              back-end development, and data management. This website highlights
              my portfolio, resume, and contact information. 
            </p>

            <p>
              I strive to combine hard and soft skills in every project.
            </p>

            {}
            <h3>Skills & Technologies</h3>
            <div className="skills-container">
              <span className="skill-tag">React</span>
              <span className="skill-tag">NodeJs</span>
              <span className="skill-tag">HTML5</span>
              <span className="skill-tag">MongoDB</span>
              <span className="skill-tag">GIT</span>
              <span className="skill-tag">Project Management</span>
            </div>
          </div>
        </div>
      </div>
    );
  }
}

export default About;
