import React from "react";
import "./Footer.css"; // You can add styles for the footer here

const Footer = () => {
  return (
    <footer>
      <div className="footer-content">
        <div className="social-icons">
          <a href="https://facebook.com" target="_blank" rel="noopener noreferrer" aria-label="Facebook">
            <i className="fab fa-facebook-f"></i>
          </a>
          <a href="https://twitter.com" target="_blank" rel="noopener noreferrer" aria-label="Twitter">
            <i className="fab fa-twitter"></i>
          </a>
          <a href="https://instagram.com" target="_blank" rel="noopener noreferrer" aria-label="Instagram">
            <i className="fab fa-instagram"></i>
          </a>
        </div>
        <div className="footer-links">
          <a href="#privacy">Privacy Policy</a>
          <a href="#terms">Terms of Service</a>
          <a href="#contact">Contact Us</a>
        </div>
        <div className="copyright">
          &copy; 2024 Online Certificate Issuance Portal. All rights reserved.
        </div>
      </div>
    </footer>
  );
};

export default Footer;
