import React, { useState } from "react";
import { Link } from "react-router-dom";
import "./Header.css";
import LoginPopup from "../Popups/LoginPopup";
import RegistrationPopup from "../Popups/RegistrationPopup";
import logo from "../../assets/logo.png";

const Header = () => {
  const [isLoginOpen, setIsLoginOpen] = useState(false);
  const [isRegisterOpen, setIsRegisterOpen] = useState(false);

  const openLoginPopup = () => setIsLoginOpen(true);
  const closeLoginPopup = () => setIsLoginOpen(false);

  const openRegistrationPopup = () => {
    setIsRegisterOpen(true);
    setIsLoginOpen(false); // Close login popup if it's open
  };
  const closeRegistrationPopup = () => setIsRegisterOpen(false);

  return (
    <nav className="navbar">
      {/* <div className="logo"><img src="assets/logo.png" alt="" /></div> */}
      <div className="logo">
      <img src={logo} alt="Website Logo" />
      </div>

      <ul className="nav-links">
        <li><Link to="/">Home</Link></li>
        <li><Link to="/apply">Apply</Link></li>
        <li><a href="#history">History</a></li>
        <li><a href="#track">Track Status</a></li>
        <li><a href="#faq">FAQ</a></li>
        <li><button className="login-button" onClick={openLoginPopup}>Login</button></li>
      </ul>

      <LoginPopup isOpen={isLoginOpen} onClose={closeLoginPopup} onRegister={openRegistrationPopup} />
      <RegistrationPopup isOpen={isRegisterOpen} onClose={closeRegistrationPopup} />
    </nav>
  );
};

export default Header;
