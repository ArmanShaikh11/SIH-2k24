import React, { useState } from "react";
import { Link } from "react-router-dom";
import bannerImage from "../../assets/banner.png";   // Adjusted path based on src/logo
import applyIcon from "../../../src/icon/upload.jpeg";    // Adjusted path based on src/logo
import historyIcon from "../../../src/icon/track.jpeg";   // Adjusted path based on src/logo
import trackIcon from "../../../src/icon/signup.jpeg";    // Adjusted path based on src/logo
import downloadIcon from "../../../src/icon/download.jpeg"; // Adjusted path based on src/logo
import application from "../../../src/icon/appl.png"; // Adjusted path based on src/logo
import appply from "../../../src/icon/applly.png"; 
import history from "../../../src/icon/history.png"; 
import track from "../../../src/icon/track.png"; 
import down from "../../../src/icon/down.png"; 
import apply1 from "../../../src/icon/Apply1.png"; 

import "./HomePage.css";


const HomePage = () => {
  const [applicationId, setApplicationId] = useState("");
  const [status, setStatus] = useState(null);

  const handleTrackApplication = (e) => {
    e.preventDefault();
    // Replace this with actual API call or logic to fetch the application status
    setStatus("Your application is under review.");
  };

  return (
    <div>
      {/* Welcome Banner */}
      <header className="welcome-section" style={{ backgroundImage: `url(${bannerImage})` }}>
        <h1>Welcome to Online Certificate Issuance Portal</h1>
        <p>Apply for caste and other certificates quickly and track the status in real-time.</p>
        <Link to="/apply">
          <button className="cta-button">Apply Now</button>
        </Link>
      </header>

      {/* Services Section */}
      <section className="services">
        <h2>Our Services</h2>
        <div className="service-cards">
          <div className="card">
            <img src={appply} alt="Apply" className="card-icon" />
            <h3>Apply for Certificates</h3>
            <p>Submit your details and upload necessary documents.</p>
          </div>
          <div className="card">
            <img src={history} alt="History" className="card-icon" />
            <h3>Applied History</h3>
            <p>Check the history of applied certificates.</p>
          </div>
          <div className="card">
            <img src={track} alt="Track" className="card-icon" />
            <h3>Track Application Status</h3>
            <p>Monitor your application progress in real-time.</p>
          </div>
          <div className="card">
            <img src={apply1} alt="Download" className="card-icon" />
            <h3>Download Certificates</h3>
            <p>Easily download your issued certificates.</p>
          </div>
        </div>
      </section>

      {/* Application Status Tracker */}
      <section className="status-tracker">
        <h2>Track Your Application</h2>
        <form className="status-form" onSubmit={handleTrackApplication}>
          <input
            type="text"
            placeholder="Enter Application ID"
            value={applicationId}
            onChange={(e) => setApplicationId(e.target.value)}
            required
          />
          <button type="submit">Track Application</button>
        </form>
        {status && <p className="status-message">{status}</p>}
      </section>

      {/* How It Works */}
      <section className="how-it-works">
        <h2>How It Works</h2>
        <div className="how-it-works-cards">
          <div className="how-it-works-card">
            <img src={trackIcon} alt="Step 1" />
            <h3>Register/Login</h3>
            <p>Create an account or log in to access the portal.</p>
          </div>
          <div className="how-it-works-card">
            <img src={application} alt="Step 2" />
            <h3>Fill Application Form</h3>
            <p>Provide necessary details and fill out the application form.</p>
          </div>
          <div className="how-it-works-card">
            <img src={applyIcon} alt="Step 3" />
            <h3>Upload Documents</h3>
            <p>Upload required documents for verification.</p>
          </div>
          <div className="how-it-works-card">
            <img src={historyIcon} alt="Step 4" />
            <h3>Track Your Application</h3>
            <p>Monitor the status of your application in real-time.</p>
          </div>
          <div className="how-it-works-card">
            <img src={down} alt="Step 5" />
            <h3>Download Certificate</h3>
            <p>Download the certificate once it is issued.</p>
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="testimonials">
        <h2>What Our Users Say</h2>
        <div className="testimonial-cards">
          <div className="testimonial-card">
            <p>"The application process was smooth, and tracking my certificate was very easy."</p>
            <h4>- User A</h4>
          </div>
          <div className="testimonial-card">
            <p>"I received my certificate quickly and efficiently. Great service!"</p>
            <h4>- User B</h4>
          </div>
          <div className="testimonial-card">
            <p>"The online system saved me a lot of time. I highly recommend it!"</p>
            <h4>- User C</h4>
          </div>
        </div>
      </section>

      {/* Contact Us Section */}
      <section className="contact-us">
        <h2>Contact Us</h2>
        <p>If you have any questions or need support, feel free to reach out to us:</p>
        <form className="contact-form">
          <input type="text" placeholder="Your Name" required />
          <input type="email" placeholder="Your Email" required />
          <textarea placeholder="Your Message" required></textarea>
          <button type="submit">Send Message</button>
        </form>
      </section>
    </div>
  );
};

export default HomePage;
