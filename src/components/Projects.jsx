
import "./Projects.css";

function Projects() {
  const projects = [
    {
      title: "Zerodha Clone – Full Stack Web Application",
      description:
        "A full-stack trading platform inspired by Zerodha, built using React.js, Node.js, Express.js, and MongoDB. It includes user signup, login, logout, session-based authentication, protected dashboard routes, secure HTTP-only session cookies, and features to view and manage holdings, positions, and orders.",
      tech:
        "React.js, JavaScript, Node.js, Express.js, MongoDB, Mongoose, Express-session, Axios, REST API, CSS3, Git & GitHub",
      github: "https://github.com/astha259/zerodha_clone",
      live: "https://zerodha-clone-kohl.vercel.app/",
      dashboard: "https://zerodha-clone-kohl.vercel.app/dashboard",
    },

    {
      title: "ShopEase – E-commerce Website",
      description:
        "A responsive e-commerce web application built with React.js and Vite. It includes product browsing, product details, cart management, wishlist, user authentication, API integration, and responsive design.",
      tech:
        "React.js, Vite, JavaScript, React Router, Context API, REST API, CSS",
      github: "https://github.com/astha259/ShopEase-Ecommerce",
      live: "https://shopease-ecommerce-psi.vercel.app/",
    },

    {
      title: "Saffron Table – Restaurant Website",
      description:
        "A modern and responsive restaurant website built with React.js and Vite. It includes a hero section, menu, gallery, reservation, about, why choose us, and contact sections.",
      tech: "React.js, Vite, JavaScript, HTML5, CSS3",
      github: "https://github.com/astha259/restaurant-website",
      live: "https://restaurant-website-coral-nine.vercel.app/",
    },

    {
      title: "Weather App",
      description:
        "A responsive weather application built with React.js that fetches real-time weather data using the OpenWeather API. Users can search for cities and view current weather details along with a 5-day forecast.",
      tech:
        "React.js, Vite, JavaScript, Context API, OpenWeather API, CSS3",
      github: "https://github.com/astha259/weather-app",
      live: "https://weather-app-eight-phi-h2qsmnnouf.vercel.app/",
    },

    {
      title: "Task Tracker Application",
      description:
        "A responsive task management application built with React.js. Users can add, complete, delete, search, and filter tasks with priority and due-date management.",
      tech:
        "React.js, Vite, JavaScript, React Hooks, HTML5, CSS3",
      github: "https://github.com/astha259/todo-app",
      live: "https://todo-app-five-alpha-49.vercel.app/",
    },
  ];

  return (
    <section id="projects" className="projects">
      <div className="projects-header">
        <p>MY WORK</p>

        <h2>
          <span>Projects</span>
        </h2>

        <p className="projects-description">
          Explore the projects I have developed using modern web technologies,
          APIs, databases, and responsive design.
        </p>
      </div>

      <div className="projects-container">
        {projects.map((project) => (
          <div className="project-card" key={project.title}>
            <h3>{project.title}</h3>

            <p className="project-description">
              {project.description}
            </p>

            <p className="tech">
              <strong>Technologies:</strong> {project.tech}
            </p>

            <div className="project-buttons">
              <a
                href={project.github}
                target="_blank"
                rel="noopener noreferrer"
              >
                GitHub
              </a>

              {project.live && (
                <a
                  href={project.live}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Live Demo
                </a>
              )}

              {project.dashboard && (
                <a
                  href={project.dashboard}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Dashboard
                </a>
              )}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Projects;
