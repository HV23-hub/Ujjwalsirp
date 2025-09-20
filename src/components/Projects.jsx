import { useContext, useState } from "react";
import { PortfolioContext } from "../context/PortfolioContext";
import ImageModal from './ImageModal'
const Projects = () => {
  const { developer } = useContext(PortfolioContext);
  const [activeFilter, setActiveFilter] = useState("*");
  const [selectedProject, setSelectedProject] = useState(null); // ← new state

  const filteredProjects = developer.projects.filter((project) => {
    if (activeFilter === "*") return true;
    return project.filter === activeFilter;
  });

  return (
    <section id="projects" className="portfolio section">
      {/* Section Title */}
      <div className="container section-title">
        <h2>Portfolio</h2>
        <p>Check out a selection of my recent design and development projects.</p>
      </div>

      <div className="container-fluid" data-aos="fade-up" data-aos-delay="100">
        <div className="isotope-layout">
          {/* Filters */}
          <ul className="portfolio-filters isotope-filters" data-aos="fade-up" data-aos-delay="200">
            {[
              { label: "All Projects", value: "*" },
              { label: "Development", value: "filter-development" },
              { label: "Api Integration", value: "filter-api" }
            ].map((filter) => (
              <li
                key={filter.value}
                onClick={() => setActiveFilter(filter.value)}
                className={activeFilter === filter.value ? "filter-active" : ""}
                style={{ cursor: "pointer" }}
              >
                {filter.label}
              </li>
            ))}
          </ul>

          {/* Portfolio Items */}
          <div className="row g-4 isotope-container" data-aos="fade-up" data-aos-delay="300">
            {filteredProjects.map((project, index) => (
              <div
                key={index}
                className={`col-xl-3 col-lg-4 col-md-6 portfolio-item ${project.filter}`}
              >
                <article className="portfolio-entry">
                  <figure className="entry-image">
                    <img
                      src={project.image}
                      className="img-fluid blurred"
                      alt={project.title}
                      loading="lazy"
                    />
                    <div className="entry-overlay">
                      <div className="overlay-content">
                        <div className="entry-meta">{project.category}</div>
                        <h3 className="entry-title">{project.title}</h3>
                        <div className="entry-links">
                          <a
                            onClick={() => setSelectedProject(project)}
                            className="expand-icon"
                          >
                            <i className="bi bi-arrows-angle-expand"></i>
                          </a>
                          <a href={project.url} target="_blank">
                            <i className="bi bi-arrow-right"></i>
                          </a>
                        </div>
                      </div>
                    </div>
                  </figure>
                </article>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Modal */}
      <ImageModal project={selectedProject} onClose={() => setSelectedProject(null)} />
    </section>
  );
};


export default Projects;
