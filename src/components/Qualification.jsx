
const Qualification = (developer) => {
  return (
    <div className="col-lg-6" data-aos="fade-left" data-aos-delay="200">
            <div className="education-section">
              <div className="section-header">
                <h2><i className="bi bi-mortarboard"></i> Academic Excellence</h2>
                <p className="section-subtitle">Educational milestones that shaped my technical foundation.</p>
              </div>

              <div className="education-timeline">
                <div className="timeline-track"></div>

                {developer.qualifications.map((edu, index) => (
                  <div className="education-item" key={index} data-aos="slide-up" data-aos-delay={300 + index * 100}>
                    <div className="timeline-marker"></div>
                    <div className="education-content">
                      <div className="degree-header">
                        <h3>{edu.degree}</h3>
                        <span className="year">{edu.startYear}-{edu.endYear}</span>
                      </div>
                      <h4 className="institution">{edu.institution}</h4>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
  );
};

export default Qualification;
