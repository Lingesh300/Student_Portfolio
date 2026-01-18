import React from 'react'
import "./Cover.css";

const Cover = () => {
  return (
    <section className="cover" id="cover">
    <div className='cover-content'>
        <h1>Lingeswaran</h1>
        <h3>Engineering Student | Frontend Developer | Research-Oriented Learner</h3>
        <p>
            An enthusiastic engineering student with a passion for building practical software solutions. I am a 
            research-oriented learner with hands-on experience in developing frontend web projects, focusing on 
            problem-solving, clean logic, and continuous improvement. I am committed to continuous learning 
            and contributing to impactful projects. 
        </p>

        <div className='cover-buttons'>
            <a href="#student-details" className='btn primary'>
                View Portfolio
            </a>
            <a
                href="/assets/resume/Lingeswaran_Resume.pdf"
                className="btn secondary"
                download
            >
                Download Resume
            </a>        
        </div>
    </div>
    </section>
  )
}

export default Cover