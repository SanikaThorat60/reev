import React from "react";
import "./App.css";
import Header from "./components/Header";
import About from "./components/About";
import Carousl from "./components/Carousl";
import Timeline from "./components/Timeline";
import Footer from "./components/Footer";
import { BrowserRouter as Router, Routes, Route, Link } from "react-router-dom";
import Reev from "./Reev";

function App() {
  return (
    <Router>
      <Header />

      <Routes>
        {/* Home page */}
        <Route
          path="/"
          element={
            <>
              <About />
              <Carousl />
              <Timeline />
            </>
          }
        />
        {/* Reev page */}
        <Route path="/reev" element={<Reev />} />
      </Routes>

      <Footer />
    </Router>

  );
}

export default App;
