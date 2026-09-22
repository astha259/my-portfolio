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
          Web Developer <span>|</span> Database & IT Support
        </h2>

        <p className="home-description">
          I build responsive and user-friendly web applications
          using React.js and JavaScript, with knowledge of MySQL,
          Linux, AWS, Networking and Technical Support.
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
          <p>Web Development • Database • Cloud • IT Support </p>
          <span></span>
        </div>

      </div>

    </section>
  );
}

export default Home;