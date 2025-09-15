import React from "react";
import "./LoginPopup.css";

const LoginPopup = ({ isOpen, onClose, onRegister }) => {
  if (!isOpen) return null;

  return (
    <div className="popup-overlay">
      <div className="popup-content">
        <button className="close-button" onClick={onClose}>X</button>
        <h2>Login</h2>
        <form>
          <label>
            Email:
            <input type="email" required />
          </label>
          <label>
            Password:
            <input type="password" required />
          </label>
          <button type="submit">Login</button>
        </form>
        <p className="popup-footer">
          Don’t have an account? <span className="register-link" onClick={onRegister}>Register here</span>
        </p>
      </div>
    </div>
  );
};

export default LoginPopup;
