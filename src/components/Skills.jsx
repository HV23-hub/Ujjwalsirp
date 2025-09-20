import { useContext } from "react";
import { PortfolioContext } from "../context/PortfolioContext";

const Skills = () => {
  const { developer } = useContext(PortfolioContext);

  const skillProgressMap = {
    "React.js": 90,
    "ASP.NET WebForms (ASPX)": 90,
    "JavaScript": 70,
    "Jquery": 60,
    "HTML": 95,
    "CSS": 80,
    "ASP.NET Core": 95,
    "C#":90,
    "Python (FastAPI, Flask)": 30,
    "SQL Server": 88,
    "My SQL": 80,
    "MongoDB": 40,
    "Windows IIS": 80,
    "Linux (Ubuntu) with Nginx": 85,
    "CI/CD Pipelines (GitHub Actions, Jenkins)": 80,
  };

  const renderSkills = (title, skills, icon, delay = 200) => (
    <div className="col-md-6" data-aos="flip-left" data-aos-delay={delay}>
      <div className="skill-card">
        <div className="skill-header">
          <i className={`bi ${icon}`}></i>
          <h3>{title}</h3>
        </div>
        <div className="skills-animation">
          {skills.map((skill, index) => {
            const progress = skillProgressMap[skill] || 70;
            return (
              <div className="skill-item" key={index}>
                <div className="skill-info">
                  <span className="skill-name">{skill}</span>
                  <span className="skill-percentage">{progress}%</span>
                </div>
                <div className="skill-bar progress">
                  <div
                    className="progress-bar"
                    role="progressbar"
                    style={{ width: `${progress}%` }}
                    aria-valuenow={progress}
                    aria-valuemin="0"
                    aria-valuemax="100"
                  ></div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );

  return (
    <section id="skills" className="skills section">
      <div className="container" data-aos="fade-up" data-aos-delay="100">
        <div className="row">
          <div className="col-lg-8">
            <div className="skills-grid">
              <div className="row g-4">
                {renderSkills("Frontend Development", developer.frontend, "bi-code-slash", 200)}
                {renderSkills("Backend Development", developer.backend, "bi-server", 300)}
                {renderSkills("Database & Storage", developer.database, "bi-database", 400)}
                {renderSkills("DevOps & Deployment", developer.devops, "bi-cloud", 500)}
              </div>
            </div>
          </div>

          <div className="col-lg-4">
            <div className="skills-summary" data-aos="fade-left" data-aos-delay="200">
              <h3>Professional Expertise</h3>
              <p></p>

              <div className="summary-stats">
                <div className="stat-item" data-aos="zoom-in" data-aos-delay="300">
                  <div className="stat-circle">
                    <i className="bi bi-trophy"></i>
                  </div>
                  <div className="stat-info">
                    <span className="stat-number">{developer.experience}+</span>
                    <span className="stat-label">Years Experience</span>
                  </div>
                </div>

                <div className="stat-item" data-aos="zoom-in" data-aos-delay="400">
                  <div className="stat-circle">
                    <i className="bi bi-diagram-3"></i>
                  </div>
                  <div className="stat-info">
                    <span className="stat-number">{developer.projects.length}+</span>
                    <span className="stat-label">Projects Completed</span>
                  </div>
                </div>

                <div className="stat-item" data-aos="zoom-in" data-aos-delay="500">
                  <div className="stat-circle">
                    <i className="bi bi-people"></i>
                  </div>
                  <div className="stat-info">
                    <span className="stat-number">{developer.clients}+</span>
                    <span className="stat-label">Happy Clients</span>
                  </div>
                </div>
              </div>

              <div className="skills-badges" data-aos="fade-up" data-aos-delay="600">
                <h4>Certifications</h4>
                <div className="badge-list">
                  <div className="skill-badge">.NET Core Expert</div>
                  <div className="skill-badge">React Developer</div>
                  <div className="skill-badge">CI/CD Specialist</div>
                  <div className="skill-badge">Full-Stack Certified</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Skills;
