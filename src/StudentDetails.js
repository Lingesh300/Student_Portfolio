import React from 'react'
import "./StudentDetails.css";

const StudentDetails = () => {
  return (
    <section className="student-details" id="student-details">
      <div className='student-card'>
        <div className='student-image'>
          <img src="https://media.licdn.com/dms/image/v2/D4D03AQFkUIi-zp0LRA/profile-displayphoto-shrink_400_400/B4DZaaKU1OHEAg-/0/1746343121569?e=1770249600&v=beta&t=KudyUBVTz8jFO7Xa3p3uPbS9UlOAfWw7xFEsYAE3L-g" alt="Student" />
        </div>
        <div className='student-info'>
          <h2>Lingeswaran</h2>
          <p><strong>Age:</strong>18</p>
          <p><strong>Major:</strong> Computer Science</p>
          <p><strong>University:</strong>R.M.D Engineering College</p>
          <p><strong>Email:</strong> lingesmar@gmail.com</p>
          <div className='student-tags'>
            <span>Frontend Development</span>
            <span>React JS</span>
            <span>Research-Oriented</span>
        </div>
      </div>
    </div>
    </section>
  );
};

export default StudentDetails;