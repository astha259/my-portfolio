
import "./Home.css";

function Home() {
  return (
    <section id="home" className="home">

      <div className="home-content">

        <p className="home-greeting">
          Hello, I'm
        </p>

        <h1>
          Astha Bharti
        </h1>

        <h2>
          Full Stack Web Developer <span>|</span> React.js & Node.js
        </h2>

        <p className="home-description">
          I am an aspiring Full Stack Web Developer with knowledge
          of React.js, JavaScript, Node.js and Express.js. I enjoy
          building responsive web applications and working with
          REST APIs, MongoDB and MySQL. I also have knowledge of
          Linux, AWS and Networking.
        </p>

        <div className="home-buttons">

          <a href="#projects" className="primary-btn">
            View Projects
          </a>

          <a href="#contact" className="secondary-btn">
            Contact Me
          </a>

        </div>

        <div className="home-line">
          <span></span>
          <p>
            React.js • Node.js • Express.js • MongoDB • MySQL
          </p>
          <span></span>
        </div>

      </div>

    </section>
  );
}

export default Home;
