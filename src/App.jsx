import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Nav from "./components/Nav";          // yahan Nav.js import karo
import Translator from "./components/Translator";
import RandomString from "./components/RandomString";
import Footer from "./components/Footer";

function App() {
  return (
    <Router> 
      <Nav />   {/* Navbar render hoga */}
      <Routes>
        <Route path="/" element={<Translator />} />
        <Route path="/random" element={<RandomString />} />
      </Routes>
      <Footer/>
    </Router>
  );
}

export default App;