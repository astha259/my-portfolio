import "./About.css";

import photo1 from "../assets/photo1.jpg";
import photo2 from "../assets/photo2.jpg";
import photo3 from "../assets/photo3.jpg";
import photo4 from "../assets/photo4.jpg";

function About() {
  return (
    <section className="about" id="about">

      <div className="about-photo">
        <img src={photo1} alt="Astha" />
        <img src={photo2} alt="Astha" />
        <img src={photo3} alt="Astha" />
        <img src={photo4} alt="Astha" />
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
          Communication Engineering with an interest in Web Development,
          Database Administration, and IT Support.
        </p>

        <p className="about-text">
          I enjoy building responsive and user-friendly web applications
          using React.js and JavaScript. Along with development, I have
          hands-on training experience in MySQL database administration,
          backup and recovery, Linux commands, and basic AWS services.
        </p>

        <p className="about-text">
          I am continuously improving my technical skills through
          practical projects and learning. I am exploring opportunities
          where I can grow in Web Development, Database, IT Support,
          and other technical roles while applying my knowledge of
          databases, cloud, Linux, and networking.
        </p>

        <div className="about-focus">
          <span>Web Development</span>
          <span>Database Administration</span>
          <span>IT Support</span>
          <span>Cloud & Linux</span>
        </div>

      </div>

    </section>
  );
}

export default About;