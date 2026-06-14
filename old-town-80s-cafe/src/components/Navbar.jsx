import "./Navbar.css";
import logo from "../assets/cafe.jpeg";

function Navbar() {
  return (
    <nav className="navbar">

      <div className="navbar-logo">
        <img src={logo} alt="Old Town 80's Cafe" />
      </div>

      <ul className="navbar-links">
        <li className="active">Home</li>
        <li>About</li>
        <li>Menu</li>
        <li>Gallery</li>
        <li>Events</li>
        <li>Contact</li>
      </ul>

      <button className="navbar-btn">
        Reserve Table
      </button>

    </nav>
  );
}

export default Navbar;
