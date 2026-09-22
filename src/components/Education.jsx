import "./Education.css";

import college1 from "../assets/college1.jpg";
import college2 from "../assets/college2.jpg";

function Education() {
  return (
    <section className="education" id="education">

      <h2>Education</h2>

      {/* B.Tech */}
      <div className="education-card">

        <div className="education-image">
          <img src={college1} alt="Government Engineering College Aurangabad" />
        </div>

        <div className="education-content">
          <h3>B.Tech – Electronics & Communication Engineering</h3>

          <h4>Government Engineering College Aurangabad</h4>

          <p className="cgpa">CGPA: 7.31</p>

          <p className="year">2022 – 2025</p>
        </div>

      </div>


      {/* Diploma */}
      <div className="education-card">

        <div className="education-image">
          <img src={college2} alt="Government Polytechnic Gaya" />
        </div>

        <div className="education-content">
          <h3>Diploma – Electronics Engineering</h3>

          <h4>Government Polytechnic Gaya</h4>

          <p className="cgpa">CGPA: 8.06</p>

          <p className="year">2019 – 2022</p>
        </div>

      </div>

    </section>
  );
}

export default Education;