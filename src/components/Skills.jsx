
import "./Skills.css";

import {
  FaReact,
  FaJsSquare,
  FaAws,
  FaLinux,
  FaHtml5,
  FaCss3Alt,
  FaGitAlt,
  FaNetworkWired,
  FaDatabase,
  FaServer,
  FaTools,
  FaNodeJs,
  FaLock,
} from "react-icons/fa";

import {
  SiMongodb,
  SiMysql,
  SiVite,
  SiExpress,
  SiAxios,
} from "react-icons/si";

function Skills() {
  const coreSkills = [
    {
      name: "React.js",
      icon: <FaReact />,
      className: "react-icon",
    },
    {
      name: "JavaScript",
      icon: <FaJsSquare />,
      className: "javascript-icon",
    },
    {
      name: "Node.js",
      icon: <FaNodeJs />,
      className: "node-icon",
    },
    {
      name: "MySQL",
      icon: <SiMysql />,
      className: "mysql-icon",
    },
    {
      name: "MongoDB",
      icon: <SiMongodb />,
      className: "mongodb-icon",
    },
    {
      name: "AWS",
      icon: <FaAws />,
      className: "aws-icon",
    },
    {
      name: "Linux",
      icon: <FaLinux />,
      className: "linux-icon",
    },
  ];

  return (
    <section id="skills" className="skills">

      {/* Heading */}
      <div className="skills-header">
        <p className="skills-subtitle">MY TECHNICAL SKILLS</p>

        <h2>
          Skills & <span>Technologies</span>
        </h2>

        <p className="skills-description">
          Technical skills and technologies I have learned and applied
          through frontend development, backend development, databases,
          authentication, cloud computing, Linux and networking.
        </p>
      </div>

      {/* Core Skills */}
      <div className="core-skills">
        {coreSkills.map((skill) => (
          <div className="core-skill-card" key={skill.name}>
            <div className={`core-skill-icon ${skill.className}`}>
              {skill.icon}
            </div>

            <h3>{skill.name}</h3>
          </div>
        ))}
      </div>

      {/* Frontend Development */}
      <div className="skill-section">
        <div className="section-heading">
          <FaReact />
          <h3>Frontend Development</h3>
        </div>

        <div className="skill-tags">
          <span><FaHtml5 className="html-icon" /> HTML5</span>
          <span><FaCss3Alt className="css-icon" /> CSS3</span>
          <span>JavaScript (ES6+)</span>
          <span>JSX</span>
          <span><SiVite className="vite-icon" /> Vite</span>
          <span>React.js</span>
          <span>React Router DOM</span>
          <span>Context API</span>
          <span>React Hooks</span>
          <span>LocalStorage</span>
          <span>Responsive Web Design</span>
        </div>
      </div>

      {/* Backend Development */}
      <div className="skill-section">
        <div className="section-heading">
          <FaNodeJs />
          <h3>Backend Development</h3>
        </div>

        <div className="skill-tags">
          <span><FaNodeJs /> Node.js</span>
          <span><SiExpress /> Express.js</span>
          <span>REST API Development</span>
          <span><SiAxios /> Axios</span>
          <span>HTTP Methods</span>
          <span>JSON</span>
          <span>CORS</span>
          <span>Environment Variables (.env)</span>
        </div>
      </div>

      {/* Authentication & Security */}
      <div className="skill-section">
        <div className="section-heading">
          <FaLock />
          <h3>Authentication & Security</h3>
        </div>

        <div className="skill-tags">
          <span>Session-based Authentication</span>
          <span>Express-session</span>
          <span>Protected Routes</span>
          <span>HTTP-only Cookies</span>
          <span>Access Control</span>
          <span>Authentication Middleware</span>
        </div>
      </div>

      {/* Database & DBA */}
      <div className="skill-section dba-section">
        <div className="section-heading">
          <FaDatabase />
          <h3>Database & DBA</h3>
        </div>

        <div className="skill-subgroup">
          <h4>Database Technologies</h4>

          <div className="skill-tags">
            <span>SQL</span>
            <span><SiMysql className="mysql-small" /> MySQL</span>
            <span><SiMongodb className="mongodb-small" /> MongoDB</span>
            <span>Mongoose</span>
            <span>Database Management</span>
            <span>CRUD Operations</span>
          </div>
        </div>

        <div className="skill-subgroup">
          <h4>Administration & Security</h4>

          <div className="skill-tags">
            <span>Database Installation & Configuration</span>
            <span>User Management</span>
            <span>Role Management</span>
            <span>Privileges & Permissions</span>
            <span>Database Access Control</span>
            <span>Database Security Basics</span>
          </div>
        </div>

        <div className="skill-subgroup">
          <h4>Backup & Recovery</h4>

          <div className="skill-tags">
            <span>Backup & Recovery Basics</span>
            <span>mysqldump</span>
            <span>Database Restore</span>
          </div>
        </div>

        <div className="skill-subgroup">
          <h4>Database Concepts</h4>

          <div className="skill-tags">
            <span>ACID Properties</span>
            <span>Indexing Basics</span>
            <span>Database Troubleshooting</span>
          </div>
        </div>
      </div>

      {/* Networking */}
      <div className="skill-section">
        <div className="section-heading">
          <FaNetworkWired />
          <h3>Networking</h3>
        </div>

        <div className="network-grid">

          <div className="network-group">
            <h4>Networking Fundamentals</h4>

            <div className="skill-tags">
              <span>OSI Model</span>
              <span>TCP/IP</span>
              <span>IPv4 / IPv6</span>
              <span>IP Addressing</span>
              <span>Subnetting Basics</span>
            </div>
          </div>

          <div className="network-group">
            <h4>Protocols & Services</h4>

            <div className="skill-tags">
              <span>DNS</span>
              <span>DHCP</span>
              <span>HTTP / HTTPS</span>
              <span>TCP / UDP</span>
              <span>Ports & Protocols</span>
            </div>
          </div>

          <div className="network-group">
            <h4>Network Components</h4>

            <div className="skill-tags">
              <span>Router Basics</span>
              <span>Switch Basics</span>
              <span>LAN / WAN</span>
              <span>Firewall Basics</span>
            </div>
          </div>

          <div className="network-group">
            <h4>Troubleshooting</h4>

            <div className="skill-tags">
              <span>Ping</span>
              <span>Traceroute</span>
              <span>Connectivity Troubleshooting</span>
              <span>Network Troubleshooting</span>
            </div>
          </div>

        </div>
      </div>

      {/* Cloud & Linux */}
      <div className="skill-section">
        <div className="section-heading">
          <FaServer />
          <h3>Cloud & Linux</h3>
        </div>

        <div className="cloud-linux-grid">

          <div className="cloud-linux-group">
            <h4>
              <FaAws className="aws-small" />
              AWS
            </h4>

            <div className="skill-tags">
              <span>EC2</span>
              <span>S3</span>
              <span>RDS</span>
              <span>IAM</span>
              <span>CloudWatch</span>
            </div>
          </div>

          <div className="cloud-linux-group">
            <h4>
              <FaLinux className="linux-small" />
              Linux
            </h4>

            <div className="skill-tags">
              <span>Linux Commands</span>
              <span>File & Directory Management</span>
              <span>Permissions</span>
              <span>chmod</span>
              <span>chown</span>
              <span>Process Management</span>
              <span>Services</span>
              <span>System Troubleshooting</span>
            </div>
          </div>

        </div>
      </div>

      {/* Tools & Version Control */}
      <div className="skill-section">
        <div className="section-heading">
          <FaTools />
          <h3>Tools & Version Control</h3>
        </div>

        <div className="skill-tags">
          <span><FaGitAlt className="git-icon" /> Git</span>
          <span>GitHub</span>
          <span>VS Code</span>
          <span>npm</span>
          <span>Vercel</span>
          <span>Render</span>
        </div>
      </div>

      {/* IT Support */}
      <div className="skill-section">
        <div className="section-heading">
          <FaTools />
          <h3>IT Support</h3>
        </div>

        <div className="skill-tags">
          <span>Technical Troubleshooting</span>
          <span>System Troubleshooting</span>
          <span>Application Troubleshooting</span>
          <span>Network Troubleshooting</span>
          <span>User Support</span>
          <span>Incident Handling</span>
          <span>Issue Resolution</span>
        </div>
      </div>

    </section>
  );
}

export default Skills;
