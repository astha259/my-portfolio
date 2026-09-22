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
} from "react-icons/fa";

import {
  SiMongodb,
  SiMysql,
  SiVite,
  SiGooglecloud,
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
          Technologies and technical skills I have learned and used
          across web development, databases, cloud, Linux and IT support.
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


      {/* Web Development */}
      <div className="skill-section">
        <div className="section-heading">
          <FaReact />
          <h3>Web Development</h3>
        </div>

        <div className="skill-tags">
          <span><FaHtml5 className="html-icon" /> HTML5</span>
          <span><FaCss3Alt className="css-icon" /> CSS3</span>
          <span>JavaScript</span>
          <span><SiVite className="vite-icon" /> Vite</span>
          <span>React Router</span>
          <span>Context API</span>
          <span>REST API</span>
          <span>Responsive Design</span>
          <span><FaGitAlt className="git-icon" /> Git & GitHub</span>
        </div>
      </div>


      {/* Database & DBA */}
      <div className="skill-section dba-section">
        <div className="section-heading">
          <FaDatabase />
          <h3>Database & DBA</h3>
        </div>

        <div className="skill-subgroup">
          <h4>Database</h4>

          <div className="skill-tags">
            <span>SQL</span>
            <span><SiMysql className="mysql-small" /> MySQL</span>
            <span><SiMongodb className="mongodb-small" /> MongoDB</span>
            <span>Database Management</span>
          </div>
        </div>

        <div className="skill-subgroup">
          <h4>Administration & Security</h4>

          <div className="skill-tags">
            <span>Database Installation & Configuration</span>
            <span>User Management</span>
            <span>Role Management</span>
            <span>Privileges & Permissions</span>
            <span>Access Control</span>
            <span>Database Security Basics</span>
          </div>
        </div>

        <div className="skill-subgroup">
          <h4>Backup & Recovery</h4>

          <div className="skill-tags">
            <span>Backup & Recovery</span>
            <span>mysqldump</span>
            <span>Database Restore</span>
          </div>
        </div>

        <div className="skill-subgroup">
          <h4>Replication & Performance</h4>

          <div className="skill-tags">
            <span>Replication</span>
            <span>ACID Properties</span>
            <span>Indexing</span>
            <span>Performance Basics</span>
            <span>Database Monitoring</span>
            <span>Troubleshooting</span>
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