import React from "react";
import "./Certificates.css";

const certificates = [
  {
    title: "Oracle Certification",
    file: "/Certificates/Lingeswaran_oracle.pdf",
  },
  {
    title: "Prompt to Prototype Workshop",
    file: "/Certificates/Lingeswaran_V_prompt_to_prototype.pdf",
  },
  {
    title: "Programming in Java",
    file: "/Certificates/Programming_In_Java.pdf",
  },
  {
    title: "Elocution Competition Certificate",
    file: "/Certificates/Lingeswaran_Elocution.pdf",
  },
];

const Certificates = () => {
  return (
    <section className="section" id="certificates">
      <h2>Certificates & Achievements</h2>

      <div className="certificate-grid">
        {certificates.map((item, index) => (
          <div className="certificate-card" key={index}>
            <h4>{item.title}</h4>
            <a href={item.file} target="_blank" rel="noopener noreferrer">
              View Certificate (PDF)
            </a>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Certificates;
