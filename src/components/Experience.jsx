import "./Experience.css";

function Experience() {
  return (
    <section className="experience" id="experience">

      <div className="experience-heading">
        <p>MY PROFESSIONAL JOURNEY</p>
        <h2>Experience</h2>
      </div>

      <div className="experience-card">

        <div className="experience-top">
          <div>
            <h3>Database Administrator Trainee</h3>
            <h4>Orbiqe Technologies Pvt. Ltd.</h4>
          </div>

          <span className="experience-date">
            Oct 2025 – March 2026
          </span>
        </div>

        <div className="experience-line"></div>

        <ul>
          <li>
            Received training in MySQL database administration and
            database management concepts.
          </li>

          <li>
            Practiced database installation, configuration, backup,
            recovery, and restore operations.
          </li>

          <li>
            Worked with database users, roles, privileges, permissions,
            and basic access control concepts.
          </li>

          <li>
            Worked with Linux commands and basic system administration
            and troubleshooting tasks.
          </li>

          <li>
            Gained exposure to AWS services including EC2, S3, IAM,
            RDS, and CloudWatch.
          </li>

          <li>
            Practiced database monitoring, troubleshooting, indexing,
            and basic performance optimization concepts.
          </li>
        </ul>

        <div className="experience-tags">
          <span>MySQL</span>
          <span>Database Administration</span>
          <span>Backup & Recovery</span>
          <span>Replication</span>
          <span>Linux</span>
          <span>AWS</span>
        </div>

      </div>

    </section>
  );
}

export default Experience;