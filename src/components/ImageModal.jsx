import '../modal.css';

const ImageModal = ({ project, onClose }) => {
  if (!project) return null;

  return (
    <div className="modal-backdrop" onClick={onClose}>
      <div className="modal-content" onClick={(e) => e.stopPropagation()}>
        <div className="modal-grid">
          {/* Left: Project Details */}
          <div className="modal-left">
            <h3 className="modal-title">{project.title}</h3>
            <p className="modal-description">{project.description}</p>

            {project.url && (
              <div className="modal-links">
                <a
                  href={project.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="modal-link-button"
                >
                  View Project
                </a>
              </div>
            )}
          </div>

          {/* Right: Image + Tech */}
          <div className="modal-right">
            <div className="modal-image-container">
              <img
                src={project.image}
                alt={project.title}
                className="modal-image"
              />
            </div>

            {project.tech && project.tech.length > 0 && (
              <div className="modal-tech">
                <h4>Technologies Used:</h4>
                <ul>
                  {project.tech.map((tech, index) => (
                    <li key={index}>{tech}</li>
                  ))}
                </ul>
              </div>
            )}
          </div>
        </div>

        <button onClick={onClose} className="close-button">Close</button>
      </div>
    </div>
  );
};

export default ImageModal;
