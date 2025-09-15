import React, { useState } from "react";
import "./IncomeCertificateForm.css";

const IncomeCertificateForm = () => {
  const [idProofType, setIdProofType] = useState("");
  const [incomeProofType, setIncomeProofType] = useState("");
  const [addressProofType, setAddressProofType] = useState("");
  const [incomeFile, setIncomeFile] = useState(null);
  const [idFile, setIdFile] = useState(null);
  const [addressFile, setAddressFile] = useState(null);
  const [photoFile, setPhotoFile] = useState(null);
  const [signatureFile, setSignatureFile] = useState(null);
  const [showPopup, setShowPopup] = useState(false);
  const [popupContent, setPopupContent] = useState({});
  const [isChecked, setIsChecked] = useState(false);

  const handleIdProofChange = (event) => {
    setIdProofType(event.target.value);
  };

  const handleIncomeProofChange = (event) => {
    setIncomeProofType(event.target.value);
  };

  const handleAddressProofChange = (event) => {
    setAddressProofType(event.target.value);
  };

  const handleFileChange = (event, setter) => {
    setter(event.target.files[0]);
  };

  const handleRemoveFile = (setter) => {
    setter(null);
  };

  const handleCheckboxChange = (event) => {
    setIsChecked(event.target.checked);
  };

  const generateApplicationID = () => {
    const randomNum = Math.floor(10000000 + Math.random() * 90000000);
    return `INC${randomNum}`;
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    if (!isChecked) {
      alert("Please confirm that the details provided are correct.");
      return;
    }
    const now = new Date();
    const formattedDate = now.toLocaleDateString();
    const formattedTime = now.toLocaleTimeString();
    setPopupContent({
      message: "Your Application for Income Certificate has been Submitted Successfully !!.",
      date: `Date: ${formattedDate}`,
      time: `Time: ${formattedTime}`,
      applicationID: `Application ID: ${generateApplicationID()}`,
    });
    setShowPopup(true);
  };

  return (
    <div className="form-container">
      <h2>Income Certificate Application</h2>
      <form onSubmit={handleSubmit}>
        {/* Form Fields */}
        <div className="form-row">
          <label className="full-width">
            Full Name:
            <input type="text" required />
          </label>
          <label className="full-width">
            Aadhaar Card Number:
            <input type="text" required />
          </label>
        </div>

        <div className="form-row">
          <label>
            Father’s Name:
            <input type="text" required />
          </label>
          <label>
            Mother’s Name:
            <input type="text" required />
          </label>
        </div>

        <div className="form-row">
          <label>
            Date of Birth:
            <input type="date" required />
          </label>
          <label>
            Country:
            <select required>
              <option value="">Select Country</option>
              <option value="India">India</option>
              <option value="China">China</option>
              <option value="Japan">Japan</option>
              <option value="UAE">UAE</option>
              <option value="UK">UK</option>
              <option value="Canada">Canada</option>
            </select>
          </label>
        </div>

        <div className="form-row">
          <label>
            State:
            <select required>
              <option value="">Select State</option>
              <option value="Maharashtra">Maharashtra</option>
              <option value="Goa">Goa</option>
              <option value="Gujrat">Gujrat</option>
              <option value="Chennai">Chennai</option>
              <option value="Madhya Pradesh">Madhya Pradesh</option>
            </select>
          </label>
          <label>
            District:
            <select required>
              <option value="">Select District</option>
              <option value="Pune">Pune</option>
              <option value="Mumbai">Mumbai</option>
              <option value="Nagpur">Nagpur</option>
              <option value="Thane">Thane</option>
              <option value="Nashik">Nashik</option>
            </select>
          </label>
        </div>

        <div className="form-row">
          <label>
            Taluka:
            <select required>
              <option value="">Select Taluka</option>
              <option value="Shahapur">Shahapur</option>
              <option value="Thane">Thane</option>
              <option value="Kalyan">Kalyan</option>
              <option value="Andheri">Andheri</option>
              <option value="Mulund">Mulund</option>
            </select>
          </label>
          <label>
            Village:
            <select required>
              <option value="">Select Village</option>
              <option value="Dadar">Dadar</option>
              <option value="Byculla">Byculla</option>
              <option value="Ghatkopar">Ghatkopar</option>
              <option value="Kurla">Kurla</option>
            </select>
          </label>
        </div>

        {/* Address and Occupation Fields */}
        <div className="address-occupation-row">
          <label className="full-width">
            Current Address:
            <input type="text" required />
          </label>
        </div>

        <div className="address-occupation-row">
          <label className="full-width">
            Permanent Address:
            <input type="text" required />
          </label>
        </div>

        <div className="form-row">
          <label className="full-width">
            Occupation:
            <input type="text" required />
          </label>
          <label className="full-width">
            Contact Number:
            <input type="text" required />
          </label>
        </div>

        {/* Income Proof Type and Upload */}
        <div className="form-row file-upload-row">
          <label>
            Income Proof Type:
            <select value={incomeProofType} onChange={handleIncomeProofChange} required>
              <option value="">Select Income Proof Type</option>
              <option value="Salary Slip">Salary Slip</option>
              <option value="Income Tax Return">Income Tax Return</option>
              <option value="Bank Statement">Bank Statement</option>
            </select>
          </label>
          <label className="file-upload">
            Income Proof:
            <input type="file" onChange={(e) => handleFileChange(e, setIncomeFile)} />
            {incomeFile && (
              <div className="file-preview">
                {incomeFile.name}
                <button type="button" className="remove-file" onClick={() => handleRemoveFile(setIncomeFile)}>X</button>
              </div>
            )}
          </label>
        </div>

        {/* ID Proof Type and Upload */}
        <div className="form-row file-upload-row">
          <label>
            ID Proof Type:
            <select value={idProofType} onChange={handleIdProofChange} required>
              <option value="">Select ID Proof Type</option>
              <option value="Aadhaar">Aadhaar</option>
              <option value="PAN">PAN</option>
              <option value="Voter Card">Voter Card</option>
              <option value="Driving License">Driving License</option>
            </select>
          </label>
          <label className="file-upload">
            ID Proof:
            <input type="file" onChange={(e) => handleFileChange(e, setIdFile)} />
            {idFile && (
              <div className="file-preview">
                {idFile.name}
                <button type="button" className="remove-file" onClick={() => handleRemoveFile(setIdFile)}>X</button>
              </div>
            )}
          </label>
        </div>

        {/* Address Proof Type and Upload */}
        <div className="form-row file-upload-row">
          <label>
            Address Proof Type:
            <select value={addressProofType} onChange={handleAddressProofChange} required>
              <option value="">Select Address Proof Type</option>
              <option value="Utility Bill">Utility Bill</option>
              <option value="Rental Agreement">Rental Agreement</option>
              <option value="Bank Statement">Bank Statement</option>
            </select>
          </label>
          <label className="file-upload">
            Address Proof:
            <input type="file" onChange={(e) => handleFileChange(e, setAddressFile)} />
            {addressFile && (
              <div className="file-preview">
                {addressFile.name}
                <button type="button" className="remove-file" onClick={() => handleRemoveFile(setAddressFile)}>X</button>
              </div>
            )}
          </label>
        </div>

        {/* Photo and Signature Upload */}
        <div className="form-row file-upload-row">
          <label className="file-upload">
            Photo:
            <input type="file" onChange={(e) => handleFileChange(e, setPhotoFile)} />
            {photoFile && (
              <div className="file-preview">
                {photoFile.name}
                <button type="button" className="remove-file" onClick={() => handleRemoveFile(setPhotoFile)}>X</button>
              </div>
            )}
          </label>
          <label className="file-upload">
            Signature:
            <input type="file" onChange={(e) => handleFileChange(e, setSignatureFile)} />
            {signatureFile && (
              <div className="file-preview">
                {signatureFile.name}
                <button type="button" className="remove-file" onClick={() => handleRemoveFile(setSignatureFile)}>X</button>
              </div>
            )}
          </label>
        </div>

        {/* Checkbox to Confirm Details */}
        <div className="form-row">
          <label>
            <input
              type="checkbox"
              checked={isChecked}
              onChange={handleCheckboxChange}
            />
 I confirm that the details provided are correct. I understand that if any false information or misbehavior is found, strict action will be taken under the relevant laws.
          </label>
        </div>

        <div className="form-row">
          <button type="submit">Submit</button>
        </div>
      </form>

      {showPopup && (
        <div className="popup">
          <div className="popup-content">
            <h3>{popupContent.message}</h3>
            <p>{popupContent.date}</p>
            <p>{popupContent.time}</p>
            <p>{popupContent.applicationID}</p>
            <button onClick={() => setShowPopup(false)}>Close</button>
          </div>
        </div>
      )}
    </div>
  );
};

export default IncomeCertificateForm;
