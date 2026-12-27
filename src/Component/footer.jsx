
import React from "react";
import "../styles/footer.css";
import logo from "../assest/logo/logo1.png";

export default function Footer() {
  return (
    <footer className="footer-section">

      <div className="footer-container">

        {/* Company Info */}
        <div className="footer-about">
          <img src={logo} alt="Nadodigal Holidays" />

          <p>
            Discover beautiful destinations and create unforgettable
            memories with Nadodigal Holidays. Your journey, our passion.
          </p>

          <div className="footer-social">
            <a href="#" aria-label="Instagram"><i className="bi bi-instagram"></i></a>
            <a href="#" aria-label="Facebook"><i className="bi bi-facebook"></i></a>
            <a href="#" aria-label="WhatsApp"><i className="bi bi-whatsapp"></i></a>
            <a href="#" aria-label="YouTube"><i className="bi bi-youtube"></i></a>
          </div>
        </div>

        {/* Quick Links */}
        <div className="footer-links">
          <h3>Quick Links</h3>
          <ul>
            <li><a href="/">Home</a></li>
            <li><a href="#about">About Us</a></li>
            <li><a href="#packages">Packages</a></li>
            <li><a href="#destination">Destinations</a></li>
            <li><a href="#enquiry">Contact Us</a></li>
          </ul>
        </div>

        {/* Destinations */}
        <div className="footer-links">
          <h3>Popular Destinations</h3>
          <ul>
            <li><a href="#packages">Munnar</a></li>
            <li><a href="#packages">Vagamon</a></li>
            <li><a href="#packages">Ooty</a></li>
            <li><a href="#packages">Kodaikanal</a></li>
            <li><a href="#packages">Coorg</a></li>
          </ul>
        </div>

        {/* Contact */}
        <div className="footer-contact">
          <h3>Contact Us</h3>

          <p>
            <i className="bi bi-telephone"></i>
            +91 90252 36592
          </p>

          <p>
            <i className="bi bi-envelope"></i>
            nadodigalholidays@gmail.com
          </p>

          <p>
            <i className="bi bi-geo-alt"></i>
            Aruppukottai, Virudhunagar ,Tamil Nadu, India
          </p>
        </div>

      </div>

      {/* Bottom Footer */}
      <div className="footer-bottom">
        <p>© 2026 Nadodigal Holidays. All Rights Reserved.</p>

        <div>
          <a href="#privacy">Privacy Policy</a>
          <a href="#terms">Terms & Conditions</a>
        </div>
      </div>

    </footer>
  );
}
