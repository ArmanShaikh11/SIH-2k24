// import React, { useState } from "react";
// import "./ApplyPage.css";
// import Popup from "../Popup/Popup";
// import IncomeCertificateForm from "../RegistrationForm/IncomeCertificateForm";
// // import SeniorCitizenCardForm from "../RegistrationForms/SeniorCitizenCardForm";
// // Import other forms here...

// // Replace these URLs with the actual paths to your images
// const images = {
//   "Income Certificate": "/images/income-certificate.png",
//   "Caste Certificate": "/images/caste-certificate.png",
//   "Residence Certificate": "/images/residence-certificate.png",
//   "Senior Citizen Card": "/images/senior-citizen-card.png",
//   "Gazette Certificate": "/images/gazette-certificate.png",
//   "Domicile Certificate": "/images/domicile-certificate.png",
//   "NCL Certificate": "/images/ncl-certificate.png",
//   "Police NOC": "/images/police-noc.png",
//   "PAN Card": "/images/pan-card.png",
//   "Election Card": "/images/election-card.png",
//   "E-Shram Card": "/images/e-shram-card.png",
//   "Food Licence": "/images/food-licence.png",
//   "EWS Certificate": "/images/ews-certificate.png",
//   "Varas Certificate": "/images/varas-certificate.png",
// };

// const ApplyPage = () => {
//   const [isPopupOpen, setIsPopupOpen] = useState(false);
//   const [isFormOpen, setIsFormOpen] = useState(false);
//   const [selectedDocument, setSelectedDocument] = useState(null);

//   const handleApplyClick = (doc) => {
//     setSelectedDocument(doc);
//     setIsPopupOpen(true);
//   };

//   const handleProceedClick = () => {
//     setIsPopupOpen(false);
//     setIsFormOpen(true);
//   };

//   const handleClosePopup = () => {
//     setIsPopupOpen(false);
//   };

//   const handleCloseForm = () => {
//     setIsFormOpen(false);
//   };

//   // List of documents required for each certificate
//   const documentRequirements = {
//     "Income Certificate": ["Income proof", "ID proof", "Address proof", "Photo (Passport Size)"],
//     "Senior Citizen Card": ["Age proof", "ID proof", "Address proof"],
//     // Add other certificate requirements here...
//   };

//   // Function to render the correct form based on the selected document
//   const renderForm = () => {
//     switch (selectedDocument) {
//       case "Income Certificate":
//         return <IncomeCertificateForm isOpen={isFormOpen} onClose={handleCloseForm} />;
//       case "Senior Citizen Card":
//         return <SeniorCitizenCardForm isOpen={isFormOpen} onClose={handleCloseForm} />;
//       // Add cases for other certificates here...
//       default:
//         return null;
//     }
//   };

//   return (
//     <div className="apply-page">
//       <header className="page-header">
//         <h1>Apply for Certificates</h1>
//         <h2>Select the certificate you want to apply for and review the required documents</h2>
//       </header>
//       <div className="card-container">
//         {Object.keys(images).map((doc, index) => (
//           <div key={index} className="card">
//             <img src={images[doc]} alt={doc} className="card-image" />
//             <div className="card-content">
//               <h3>{doc}</h3>
//               <button className="apply-button" onClick={() => handleApplyClick(doc)}>Apply</button>
//             </div>
//           </div>
//         ))}
//       </div>
//       {/* Popup for documents required */}
//       <Popup
//         isOpen={isPopupOpen}
//         onClose={handleClosePopup}
//         documents={documentRequirements[selectedDocument] || []}
//         onProceed={handleProceedClick} // Proceed button will trigger form opening
//       />
//       {/* Render the selected form */}
//       {isFormOpen && renderForm()}
//     </div>
//   );
// };

// export default ApplyPage;


import React, { useState } from "react";
import "./ApplyPage.css";
import Popup from "../Popup/Popup";
import IncomeCertificateForm from "../RegistrationForm/IncomeCertificateForm";
// import SeniorCitizenCardForm from "../RegistrationForms/SeniorCitizenCardForm";
// Import other forms here...

const images = {
  "Income Certificate": "/images/income-certificate.png",
  "Caste Certificate": "/images/caste-certificate.png",
  "Residence Certificate": "/images/residence-certificate.png",
  "Senior Citizen Card": "/images/senior-citizen-card.png",
  "Gazette Certificate": "/images/gazette-certificate.png",
  "Domicile Certificate": "/images/domicile-certificate.png",
  "NCL Certificate": "/images/ncl-certificate.png",
  "Police NOC": "/images/police-noc.png",
  "PAN Card": "/images/pan-card.png",
  "Election Card": "/images/election-card.png",
  "E-Shram Card": "/images/e-shram-card.png",
  "Food Licence": "/images/food-licence.png",
  "EWS Certificate": "/images/ews-certificate.png",
  "Varas Certificate": "/images/varas-certificate.png",
  // Add other certificates here...
};

const ApplyPage = () => {
  const [isPopupOpen, setIsPopupOpen] = useState(false);
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [selectedDocument, setSelectedDocument] = useState(null);

  const handleApplyClick = (doc) => {
    setSelectedDocument(doc);
    setIsPopupOpen(true);
  };

  const handleProceedClick = () => {
    setIsPopupOpen(false);
    setIsFormOpen(true);
  };

  const handleClosePopup = () => {
    setIsPopupOpen(false);
  };

  const handleCloseForm = () => {
    setIsFormOpen(false);
  };

  const documentRequirements = {
    "Income Certificate": ["Income proof", "ID proof", "Address proof", "Photo (Passport Size)"],
    // Add other certificate requirements here...
  };

  const renderForm = () => {
    switch (selectedDocument) {
      case "Income Certificate":
        return <IncomeCertificateForm />;
      // Add other cases for other forms here...
      default:
        return null;
    }
  };

  return (
    <div className="apply-page">
      <header className="page-header">
        <h1>Apply for Certificates</h1>
        <h2>Select the certificate you want to apply for and review the required documents</h2>
      </header>
      <div className="card-container">
        {Object.keys(images).map((doc, index) => (
          <div key={index} className="card">
            <img src={images[doc]} alt={doc} className="card-image" />
            <div className="card-content">
              <h3>{doc}</h3>
              <button className="apply-button" onClick={() => handleApplyClick(doc)}>Apply</button>
            </div>
          </div>
        ))}
      </div>
      <Popup
        isOpen={isPopupOpen}
        onClose={handleClosePopup}
        documents={documentRequirements[selectedDocument] || []}
        documentType={selectedDocument} // Pass the documentType to Popup
      />
      {isFormOpen && renderForm()}
    </div>
  );
};

export default ApplyPage;
