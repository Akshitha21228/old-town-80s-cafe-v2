import React from "react";
import "./Footer.css";

function Footer() {
  return (
    <footer className="footer">
      <div className="footer-container">

        {/* BRAND */}
        <div className="footer-section">
          <h2 className="logo">Old Town 80's Cafe</h2>
          <p className="tagline">
            Good vibes, great food & cozy memories.
          </p>
        </div>

        {/* CONTACT */}
        <div className="footer-section">
          <h3>Contact</h3>
          <p>📍 Street No 9, AP State Housing Board, Krishna Giri Enclave, Tarnaka, Secunderabad, Telangana 500017</p>
          <p>📞 091825 24550</p>
        </div>

        {/* QUICK LINKS */}
        <div className="footer-section">
          <h3>Order Online</h3>
          <p>
            🍔 <a href="https://www.swiggy.com" target="_blank">Swiggy</a>
          </p>
          <p>
            🍕 <a href="https://www.zomato.com" target="_blank">Zomato</a>
          </p>
        </div>

        {/* SOCIAL */}
        <div className="footer-section">
          <h3>Follow Us</h3>
          <p>
            📸{" "}
            <a
              href="https://www.instagram.com/oldtown80s_cafe"
              target="_blank"
            >
              Instagram
            </a>
          </p>
        </div>

      </div>

      <div className="footer-bottom">
        <p>© {new Date().getFullYear()} Old Town 80's Cafe. All rights reserved.</p>
      </div>
    </footer>
  );
}

export default Footer;