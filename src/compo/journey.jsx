import React from "react";
import "./styles/style.css";

const Journey = () => {
  return (
    <section className="journey">
      <h1 className="journey-title">My Journey</h1>
      <p className="journey-subtitle">
        Learning, exploring, and growing through hands-on experiences
      </p>

      <div className="timeline">

        {/* Experience 1 */}
        <div className="timeline-item">
          <div className="timeline-dot"></div>
          <div className="timeline-content">
            <h2>AI Intern</h2>
            <h3>Edunet Foundation · Virtual</h3>
            <span>Jan 2025 – Feb 2025</span>
            <p>
              Completed a certified Artificial Intelligence internship with
              hands-on exposure to machine learning, deep learning, and AI
              applications. Worked on predictive analytics and automation
              projects using Python and TensorFlow.
            </p>
          </div>
        </div>

      </div>
    </section>
  );
};

export default Journey;
