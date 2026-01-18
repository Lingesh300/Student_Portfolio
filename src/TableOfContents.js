import React from "react";
import "./TableOfContents.css";

const TableOfContents = () => {
  return (
    <nav className="toc">
      <ul>
        <li><a href="#student-details">Details</a></li>
        <li><a href="#introduction">Introduction</a></li>
        <li><a href="#learning-artifacts">Learning Artifacts</a></li>
        <li><a href="#reflections">Reflections</a></li>
        <li><a href="#faculty-feedback">Faculty Feedback</a></li>
        <li><a href="#certificates">Certificates</a></li>
        <li><a href="#self-evaluation">Self Evaluation</a></li>
      </ul>
    </nav>
  );
};

export default TableOfContents;
