import React from "react";
import { useNavigate } from "react-router-dom";
import "./Popup.css";

const Popup = ({ isOpen, onClose, documents, documentType }) => {
  const navigate = useNavigate();

  if (!isOpen) return null;

  const handleProceed = () => {
    // Navigate to the corresponding form page based on the documentType
    if (documentType === "Income Certificate") {
      navigate("/apply/income-certificate");
    }
    // Add navigation for other document types here...
    onClose();
  };

  return (
    <div className="popup-overlay">
      <div className="popup-content">
        <button className="close-button" onClick={onClose}>X</button>
        <h2>Documents Required</h2>
        <ul className="document-list">
          {documents.map((doc, index) => (
            <li key={index}>{doc}</li>
          ))}
        </ul>
        <button className="proceed-button" onClick={handleProceed}>Proceed</button>
      </div>
    </div>
  );
};

export default Popup;
