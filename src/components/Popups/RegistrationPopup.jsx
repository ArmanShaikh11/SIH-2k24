import React, { useState } from "react";
import "./RegistrationPopup.css";

const RegistrationPopup = ({ isOpen, onClose, onLogin }) => {
  if (!isOpen) return null;

  return (
    <div className="popup-overlay">
      <div className="popup-content">
        <button className="close-button" onClick={onClose}>X</button>
        <h2>Register</h2>
        <form>
          <label>Name:
            <input type="text" required />
          </label>
          <label>Email:
            <input type="email" required />
          </label>
          <label>Password:
            <input type="password" required />
          </label>
          <label>Confirm Password:
            <input type="password" required />
          </label>
          <button type="submit" className="proceed-button">Register</button>
        </form>
        <p className="popup-footer">
          Already have an account? <span className="login-link" onClick={onLogin}>Login here</span>
        </p>
      </div>
    </div>
  );
};

export default RegistrationPopup;
