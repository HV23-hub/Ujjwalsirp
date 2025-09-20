import { useContext } from "react";
import { PortfolioContext } from "../context/PortfolioContext";
import { generateResumePDF } from "../utils/generateResumePDF";

const About = () => {
    const { developer } = useContext(PortfolioContext);
 return (
    <section id="about" class="about section">
      <div class="container section-title">
        <h2>About</h2>
        <p>With a passion for full-stack development,designing and developing complex applications with expertise in React and ASP.Net Core.</p>
      </div>

      <div class="container" data-aos="fade-up" data-aos-delay="100">

        <div class="row align-items-center">

          <div class="col-lg-5" data-aos="fade-right" data-aos-delay="200">
            <div class="profile-image-wrapper">
              <div class="profile-image">
                <img src="assets/img/profile/profile-square-1.webp" alt="Profile" class="img-fluid"/>
              </div>
              <div class="signature-section">
                {/* <img src="assets/img/misc/signature-1.webp" alt="Signature" class="signature"/> */}
                <p class="quote">Building meaningful digital experiences through creative code.</p>
              </div>
            </div>
          </div>

          <div class="col-lg-7" data-aos="fade-left" data-aos-delay="300">
            <div class="about-content">
              <div class="intro">
                <h2>Hi, I'm {developer.fullName} - a {developer.role}</h2>
                <p>{developer.aboutme}</p>
              </div>

              <div class="skills-grid">
                <div class="skill-item" data-aos="zoom-in" data-aos-delay="400">
                  <div class="skill-icon">
                    <i class="bi bi-palette"></i>
                  </div>
                  <h4>Fronted Dev</h4>
                  <p>{developer.frontend.join(", ")}</p>
                </div>
                <div class="skill-item" data-aos="zoom-in" data-aos-delay="450">
                  <div class="skill-icon">
                    <i class="bi bi-code-slash"></i>
                  </div>
                  <h4>Backend</h4>
                  <p>{developer.backend.join(", ")}</p>
                </div>
                <div class="skill-item" data-aos="zoom-in" data-aos-delay="500">
                  <div class="skill-icon">
                    <i class="bi bi-cloud"></i>
                  </div>
                  <h4>Devops</h4>
                  <p>{developer.devops.join(", ")}</p>
                </div>
              </div>

             <div className="journey-timeline" data-aos="fade-up" data-aos-delay="300">
                {developer.timelineData.map((item, index) => (
                  <div key={index} className="timeline-item">
                    <div className="year">{item.year}</div>
                    <div className="description">{item.description}</div>
                  </div>
                ))}
              </div>

              <div class="cta-section" data-aos="fade-up" data-aos-delay="400">
                <div class="fun-fact">
                  <span class="emoji">☕</span>
                  <span class="text">Coffee-fueled developer based in India</span>
                </div>
                <div class="action-buttons">
                  <a href="#projects" class="btn btn-primary">View My Work</a>
                  <a href="#" class="btn btn-outline" onClick={() => generateResumePDF(developer)}  >Download Resume</a>
                </div>
              </div>

            </div>
          </div>

        </div>

      </div>

    </section>
  );
}

export default About
