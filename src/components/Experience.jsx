

const Experience = (developer) => {

  return (
    <div className="col-lg-6" data-aos="fade-right" data-aos-delay="200">
            <div className="experience-section">
              <div className="section-header">
                <h2><i className="bi bi-briefcase"></i> Professional Journey</h2>
                <p className="section-subtitle">A timeline of my work experience and contributions.</p>
              </div>

              <div className="experience-cards">
                {developer.experienceDetails.map((exp, index) => (
                  <div className="experience-card" key={index} data-aos="zoom-in" data-aos-delay={300 + index * 100}>
                    <div className="card-header">
                      <div className="role-info">
                        <h3>{exp.role}</h3>
                        <h4>{exp.company}</h4>
                      </div>
                      <span className="duration">{exp.startDate}-{exp.endDate}</span>
                    </div>
                    <div className="card-body">
                      <p>{exp.description}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
  );
};

export default Experience;
