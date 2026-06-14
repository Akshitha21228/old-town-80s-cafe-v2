import "./About.css";
import aboutImg from "../assets/about.jpeg";

function About() {
  return (
    <section className="about">

      <div className="about-image">
        <img src={aboutImg} alt="Cafe Interior" />
      </div>

      <div className="about-content">

        <span className="section-tag">
          WELCOME TO OLD TOWN 80'S CAFE
        </span>

        <h2>
          A Cozy Place For Good Food & Great Memories
        </h2>

        <p>
          Discover a warm and inviting atmosphere where
          delicious food, refreshing beverages, and
          meaningful conversations come together.
          Whether you're meeting friends, spending time
          with family, or simply enjoying a peaceful break,
          Old Town 80's Cafe offers an experience you'll
          always remember.
        </p>

        <button className="about-btn">
          Explore More
        </button>

      </div>

    </section>
  );
}

export default About;