import React from 'react';
import './styles/style.css';
// import illus from '../assets/illus.png';
import side from '../assets/sideimg.png';

const About = () => {
  return (
    <div className="about">

      <h1>About Me</h1>
      <p className="about-text">
        I am a passionate software developer with a strong interest in
        Artificial Intelligence, Python, and full-stack development.
        I enjoy solving problems, learning new technologies, and building
        meaningful projects. My goal is to work in a top product-based
        company as an AI or Python developer.
      </p>

      <div className="education">
        <h2>Education</h2>

        <div className="edu-card">
          <h3>Bachelor of Computer Science & Eng</h3>
          <span>2023 – 2027</span>
          <p>Velammal Engineering College</p>
        </div>
      </div>
        <div className="illustration">
            <img src={side} alt="Illustration" />
        </div>
    </div>
  );
};

export default About;
