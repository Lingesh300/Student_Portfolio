import React from "react";
import "./LearningArtifacts.css";

const LearningArtifacts = () => {
  return (
    <section className="section" id="learning-artifacts">
      <h2>Learning Artifacts</h2>

      <div className="artifact-grid">
        <div className="artifact-card">
          <h3>Student Portfolio Website</h3>
          <p>
            Designed and developed a personal academic portfolio using React to
            organize learning sections, reflections, and achievements in a
            structured manner.
          </p>
          <span>Tools: HTML, CSS, JavaScript, React</span>
        </div>

        <div className="artifact-card">
          <h3>Stress Managing To-Do Application</h3>
          <p>
            Developed a stress-managing to-do application that helps users plan,
            prioritize, and track daily tasks in a simple and organized way,
            reducing cognitive overload.
          </p>
          <span>Tools: React JS, JavaScript, CSS</span>
        </div>

        <div className="artifact-card">
          <h3>React Component Architecture</h3>
          <p>
            Learned to structure applications using reusable React components,
            managing state effectively to improve scalability and maintainability.
          </p>
          <span>Skills: Component Design, State Management</span>
        </div>

        <div className="artifact-card">
          <h3>Problem Solving and Debugging</h3>
          <p>
            Gained experience identifying and resolving logical and runtime
            errors while working with React applications and component flows.
          </p>
          <span>Skills: Debugging, Logical Thinking</span>
        </div>
      </div>
    </section>
  );
};

export default LearningArtifacts;
