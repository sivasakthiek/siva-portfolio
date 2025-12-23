import React from 'react';
import siva from '../assets/sivaimg.png';

const Home = () => {
  return (
    <div className="home-container">
      <div className="home-wrapper">

        {/* Image Section */}
        <div className="side-img">
          <img src={siva} alt="Sivasakthi" />
        </div>

        {/* Text Section */}
        <div className="hero">
          <h1>I'm Sivasakthi,</h1>
          <h1 className="ml-title">Aspiring ML Engineer</h1>

          <p>
            I’m a pre-final year Computer Science student passionate about machine learning,
            AI, and creating practical web-based solutions through code.
          </p>

          <h6>
            CSE Student | Python Developer | Building intelligent and user-friendly applications
          </h6>
        </div>

      </div>
    </div>
  );
};

export default Home;
