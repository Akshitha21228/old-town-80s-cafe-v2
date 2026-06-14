import "./Experience.css";

import exp1 from "../assets/exp1.jpeg";
import exp2 from "../assets/exp2.jpeg";
import exp3 from "../assets/exp3.jpeg";
import exp4 from "../assets/exp4.jpeg";

function Experience() {
  return (
    <section className="experience">

      <div className="experience-content">

        <span className="experience-tag">
          THE EXPERIENCE
        </span>

        <h2>
          Experience The Perfect Ambience
        </h2>

        <p>
          Step into a space where comfort, great food,
          and memorable moments come together. Whether
          you're enjoying a coffee break, spending time
          with friends, or capturing beautiful memories,
          Old Town 80's Cafe offers a unique experience
          for every guest.
        </p>

        <div className="experience-features">
          <div className="feature">
            <span>☕</span>
            <h4>Premium Coffee</h4>
          </div>

          <div className="feature">
            <span>🍽️</span>
            <h4>Great Food</h4>
          </div>

          <div className="feature">
            <span>✨</span>
            <h4>Cozy Ambience</h4>
          </div>

          <div className="feature">
            <span>📸</span>
            <h4>Photo Friendly</h4>
          </div>
        </div>

      </div>

      <div className="experience-gallery">

        <img src={exp1} alt="Experience 1" />
        <img src={exp2} alt="Experience 2" />
        <img src={exp3} alt="Experience 3" />
        <img src={exp4} alt="Experience 4" />

      </div>

    </section>
  );
}

export default Experience;