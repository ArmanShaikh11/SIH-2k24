import React from "react";
import { BrowserRouter as Router, Route, Routes } from "react-router-dom";
import Header from "./components/Header/Header";
import Footer from "./components/Footer/Footer";
import HomePage from "./components/HomePage/HomePage";
import ApplyPage from "./components/ApplyPage/ApplyPage";
import IncomeCertificateForm from "./components/RegistrationForm/IncomeCertificateForm";
import "./App.css";

const App = () => {
  return (
    <Router>
      <Header />
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/apply" element={<ApplyPage />} />
        <Route path="/apply/income-certificate" element={<IncomeCertificateForm />} />
        {/* Add routes for other forms here... */}
      </Routes>
      <Footer />
    </Router>
  );
};

export default App;
