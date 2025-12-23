import React, { useState } from "react";
import "./styles/style.css";
import skl from "../assets/skiils.png";

const Skills = () => {
  const [active, setActive] = useState("tech");

  return (
    <div className="skills-alt">
      <h1>My Skills</h1>

      {/* Tabs */}
      <div className="skill-tabs">
        <button onClick={() => setActive("tech")} className={active === "tech" ? "active" : ""}>
          Tech
        </button>
        <button onClick={() => setActive("ai")} className={active === "ai" ? "active" : ""}>
          AI / ML
        </button>
        <button onClick={() => setActive("tools")} className={active === "tools" ? "active" : ""}>
          Tools
        </button>
      </div>

      {/* Content Wrapper */}
      <div className="skills-wrapper">

        {/* Skills list */}
        <div className="skills-content">
          {active === "tech" && (
            <>
              <Skill title="Python" level="85%" />
              <Skill title="Java" level="70%" />
              <Skill title="JavaScript" level="60%" />
              <Skill title="React" level="65%" />
            </>
          )}

          {active === "ai" && (
            <>
              <Skill title="Machine Learning" level="60%" highlight />
              <Skill title="NumPy & Pandas" level="85%" />
              <Skill title="Matplotlib" level="70%" />
              <Skill title="Scikit-learn" level="55%" />
            </>
          )}

          {active === "tools" && (
            <>
              <Skill title="Git & GitHub" level="80%" />
              <Skill title="VS Code" level="90%" />
              <Skill title="Flask" level="60%" />
            </>
          )}
        </div>

        {/* Illustration (rendered ONCE) */}
        <div className="illus">
          <img src={skl} alt="Skills Illustration" />
        </div>

      </div>
    </div>
  );
};

const Skill = ({ title, level, highlight }) => {
  return (
    <div className={`skill-row ${highlight ? "highlight" : ""}`}>
      <div className="skill-header">
        <span>{title}</span>
        <span>{level}</span>
      </div>
      <div className="skill-bar">
        <div className="skill-fill" style={{ width: level }}></div>
      </div>
    </div>
  );
};

export default Skills;
