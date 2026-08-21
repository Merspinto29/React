import React from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";

import Navbar from "./Components/navbar/Navbar";
import Footer from "./Components/Footer/Footer";

import Home from "./Components/Pages/home/Home";
import About from "./Components/Pages/about/About";
import Services from "./Components/Pages/services/Services";
import Contact from "./Components/Pages/contact/Contact";

const App = () => {
  return (
    <BrowserRouter>
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/services" element={<Services />} />
        <Route path="/contact" element={<Contact />} />
      </Routes>
      <Footer />
    </BrowserRouter>
  );
};

export default App;