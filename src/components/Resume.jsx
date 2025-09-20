import { useContext } from "react";
import Experience from "./Experience";
import Qualification from "./Qualification";
import { PortfolioContext } from "../context/PortfolioContext";

const Resume = () => {
  const { developer } = useContext(PortfolioContext);

  return (
    <section id="resume" className="resume section">
      {/* Section Title */}
      <div className="container section-title">
        <h2>Achievement</h2>
        <p>Professional Journey and Academic Excellence </p>
      </div>

      <div className="container" data-aos="fade-up" data-aos-delay="100">
        <div className="row">
          {/* Experience Section */}
           <Experience experienceDetails={developer.experienceDetails}/>
          {/* Education Section */}
          <Qualification qualifications={developer.qualifications}/>
        </div>
      </div>
    </section>
  );
};

export default Resume;
