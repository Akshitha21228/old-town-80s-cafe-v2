import Navbar from "./components/Navbar";
import "./App.css";
import About from "./components/About";
import Menu from "./components/Menu";
import Experience from "./components/Experience";
import GuestLove from "./components/GuestLove";
import Footer from "./components/Footer";
function App() {
  return (
    <>
      <Navbar />

      <section className="hero">

        <div className="hero-content">

          <div className="retro-badge">
            SINCE THE 80'S
          </div>

          <h1>
            Old Town
            <span>80's Cafe</span>
          </h1>

          <p>
            A place where great food, warm memories,
            and timeless conversations come together.
          </p>

          <div className="synth-line"></div>

          <div className="hero-buttons">
            <button className="primary-btn">
              Explore Menu
            </button>

            <button className="secondary-btn">
              Visit Us
            </button>
          </div>

        </div>

      </section>
       <About />
       <Menu />
       <Experience />
       <GuestLove />
        <Footer />
    </>
  );
}

export default App;