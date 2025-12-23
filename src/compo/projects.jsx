import React from "react";
import "./styles/style.css";

const Projects = () => {
  return (
    <section className="projects">
      <h1 className="projects-title">Projects</h1>
      <p className="projects-subtitle">
        A collection of projects I built while learning and experimenting with
        development and AI
      </p>

      <div className="projects-grid">

        {/* Project 1 */}
        <div className="project-card">
          <h2>CGPA Calculator</h2>
          <span>Html · Css · Logic Building</span>
          <p>
            Developed a CGPA calculator to compute semester-wise and overall
            grades based on user input. Focused on clean logic, accuracy, and
            beginner-friendly implementation.
          </p>
         <div className="project-links">
  <a
    href="https://github.com/sivasakthiek/cgpa"
    target="_blank"
    rel="noopener noreferrer"
    className="project-btn github-btn"
  >
    GitHub
  </a>

  
</div>

        </div>

        {/* Project 2 */}
        <div className="project-card">
          <h2>Simple Calculator</h2>
          <span>HTML · CSS · JavaScript</span>
          <p>
            Built a simple calculator capable of performing basic arithmetic
            operations. Designed with a clean interface to strengthen core
            JavaScript concepts.
          </p>
          <div className="project-links">
  <a
    href="https://github.com/sivasakthiek/Simple-calculator"
    target="_blank"
    rel="noopener noreferrer"
    className="project-btn github-btn"
  >
    GitHub
  </a>

  <a
    href="https://sivasakthiek.github.io/Simple-calculator/"
    target="_blank"
    rel="noopener noreferrer"
    className="project-btn demo-btn"
  >
    Live
  </a>
</div>

        </div>

        {/* Project 3 */}
        <div className="project-card">
          <h2>Weather Application</h2>
          <span>JavaScript · API · HTML · CSS</span>
          <p>
            Created a weather application that fetches real-time weather data
            using a public API. Displays temperature, weather conditions, and
            location-based updates.
          </p>
          <div className="project-links">
  <a
    href="https://github.com/sivasakthiek/weather-app"
    target="_blank"
    rel="noopener noreferrer"
    className="project-btn github-btn"
  >
    GitHub
  </a>
</div>

        </div>

        {/* Project 4 */}
        <div className="project-card">
          <h2>Movie Recommendation App</h2>
          <span>Python · Machine Learning</span>
          <p>
            Developed a basic movie recommendation system using machine learning
            techniques. Implemented content-based filtering to suggest movies
            based on user preferences.
          </p>
          <div className="project-links">
  <a
    href="https://github.com/sivasakthiek/movie-recommendation-system"
    target="_blank"
    rel="noopener noreferrer"
    className="project-btn github-btn"
  >
    GitHub
  </a>

  <a
    href="https://mini-movie-recommendation-system.streamlit.app/"
    target="_blank"
    rel="noopener noreferrer"
    className="project-btn demo-btn"
  >
    Live
  </a>
</div>

        </div>

        {/* Project 5 */}
        <div className="project-card">
          <h2>House Price Prediction</h2>
          <span>Python · Machine Learning</span>
          <p>
            Built a machine learning model to predict house prices based on key
            features. Focused on data preprocessing, model training, and
            performance evaluation.
          </p>
          <div className="project-links">
  <a
    href="https://github.com/your-username/project-repo"
    target="_blank"
    rel="noopener noreferrer"
    className="project-btn github-btn"
  >
    GitHub
  </a>

  <a
    href="https://your-live-demo-link.com"
    target="_blank"
    rel="noopener noreferrer"
    className="project-btn demo-btn"
  >
    Live
  </a>
</div>

        </div>

        {/* Project 6 */}
        <div className="project-card">
          <h2>Personal Portfolio Website</h2>
          <span>React · HTML · CSS</span>
          <p>
            Designed and developed a responsive personal portfolio website to
            showcase my skills, projects, and experience with a modern and clean
            user interface.
          </p>
          <div className="project-links">
  <a
    href="https://github.com/your-username/project-repo"
    target="_blank"
    rel="noopener noreferrer"
    className="project-btn github-btn"
  >
    GitHub
  </a>

  <a
    href="https://your-live-demo-link.com"
    target="_blank"
    rel="noopener noreferrer"
    className="project-btn demo-btn"
  >
    Live
  </a>
</div>

        </div>

      </div>
    </section>
  );
};

export default Projects;
