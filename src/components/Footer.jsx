import "./Footer.css";

function Footer() {
  return (
    <footer className="footer">
      <div className="footer-content">
        <h3>Astha Bharti</h3>

        <p className="footer-text">
          Web Developer | Database & IT Support
        </p>

        <div className="social-links">
          {/* Email */}
          <a
            href="mailto:astha2592003@gmail.com"
            aria-label="Email"
            title="Email"
          >
            <i className="fa-solid fa-envelope"></i>
          </a>

          {/* LinkedIn */}
          <a
            href="https://www.linkedin.com/in/astha25/"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="LinkedIn"
            title="LinkedIn"
          >
            <i className="fa-brands fa-linkedin-in"></i>
          </a>

          {/* GitHub */}
          <a
            href="https://github.com/astha259"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="GitHub"
            title="GitHub"
          >
            <i className="fa-brands fa-github"></i>
          </a>

          {/* WhatsApp */}
          <a
            href="https://wa.me/918252652365"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="WhatsApp"
            title="WhatsApp"
          >
            <i className="fa-brands fa-whatsapp"></i>
          </a>
        </div>
      </div>

      <div className="footer-line"></div>

      <p className="copyright">
        © 2026 Astha Bharti. All Rights Reserved.
      </p>
    </footer>
  );
}

export default Footer;