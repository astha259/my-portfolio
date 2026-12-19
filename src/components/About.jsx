
import "./About.css";

import photo1 from "../assets/photo1.jpg";
import photo2 from "../assets/photo2.jpg";
import photo3 from "../assets/photo3.jpg";
import photo4 from "../assets/photo4.jpg";

function About() {
  return (
    <section className="about" id="about">

      <div className="about-photo">
        <img src={photo1} alt="Astha Bharti" />
        <img src={photo2} alt="Astha Bharti" />
        <img src={photo3} alt="Astha Bharti" />
        <img src={photo4} alt="Astha Bharti" />
      </div>

      <div className="about-content">

        <p className="about-subtitle">
          GET TO KNOW ME
        </p>

        <h2>
          About <span>Me</span>
        </h2>

        <p className="about-intro">
          I am Astha Bharti, a B.Tech graduate in Electronics &
          Communication Engineering with a strong interest in
          Full Stack Web Development.
        </p>

        <p className="about-text">
          I have knowledge of frontend technologies including
          HTML, CSS, JavaScript and React.js, along with backend
          technologies such as Node.js and Express.js. I have
          worked with MongoDB, MySQL and REST APIs while building
          practical web development projects.
        </p>

        <p className="about-text">
          I have also gained training experience in MySQL Database
          Administration, including database management, backup
          and recovery. Additionally, I have knowledge of Linux,
          AWS and computer networking fundamentals.
        </p>

        <p className="about-text">
          I enjoy learning new technologies, solving technical
          problems and turning ideas into functional web applications.
          I am continuously improving my development skills through
          hands-on projects and practical learning.
        </p>

        <div className="about-focus">
          <span>Frontend Development</span>
          <span>Backend Development</span>
          <span>Database Management</span>
          <span>Cloud & Linux</span>
        </div>

      </div>

    </section>
  );
}

export default About;
