import { useContext } from "react";
import { PortfolioContext } from "../context/PortfolioContext";

const Services = () => {
  const { developer } = useContext(PortfolioContext);

  return (
    <section id="services" className="services section">
      {/* Section Title */}
      <div className="container section-title">
        <h2>Services</h2>
        <p>Explore the range of professional services I offer to meet your business and technical needs.</p>
      </div>

      <div className="container" data-aos="fade-up" data-aos-delay="100">
        <div className="row g-4">
          {developer.services.map((service, index) => (
            <div className="col-lg-4 col-md-6" key={index} data-aos="fade-up" data-aos-delay={100 + index * 100}>
              <div className="service-item">
                <div className="icon">
                  <i className={service.icon}></i>
                </div>
                <h3>{service.title}</h3>
                <p>{service.description}</p>
                <div className="card-links">
                  <a href={service.link} className="link-item">
                    Learn More <i className="bi bi-arrow-right"></i>
                  </a>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;
