import React, { Component } from 'react';
import './App.css';

import About from './About';
import Portfolio from './Portfolio';
import Resume from './Resume';
import Contact from './Contact';

class App extends Component {
  constructor(props) {
    super(props);
    this.state = {
      currentComponent: 'about' 
    };
  }
  handleNavClick = (component) => {
    this.setState({ currentComponent: component });
  };

  render() {
    return (
      <div className="personal-profile-app">
        {}
        <header className="header-navigation">
          <div className="navigation-menu">
            <p
              className={this.state.currentComponent === 'about' ? 'active' : ''}
              onClick={() => this.handleNavClick('about')}
            >
              About Me
            </p>
            <p
              className={this.state.currentComponent === 'portfolio' ? 'active' : ''}
              onClick={() => this.handleNavClick('portfolio')}
            >
              Portfolio
            </p>
            <p
              className={this.state.currentComponent === 'resume' ? 'active' : ''}
              onClick={() => this.handleNavClick('resume')}
            >
              Resume
            </p>
            <p
              className={this.state.currentComponent === 'contact' ? 'active' : ''}
              onClick={() => this.handleNavClick('contact')}
            >
              Contact
            </p>
          </div>
        </header>

        {}
        <main className="main-content-area">
          {this.state.currentComponent === 'about' && <About />}
          {this.state.currentComponent === 'portfolio' && <Portfolio />}
          {this.state.currentComponent === 'resume' && <Resume />}
          {this.state.currentComponent === 'contact' && <Contact />}
        </main>
      </div>
    );
  }
}
export default App;
