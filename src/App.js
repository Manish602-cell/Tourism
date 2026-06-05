import "./App.css";
import { BrowserRouter, Routes, Route, Link } from "react-router-dom";

import Home from "./MyComponents/Home";
import Destinations from "./MyComponents/Destinations";
import Packages from "./MyComponents/Packages";
import Gallery from "./MyComponents/Gallery";
import Contact from "./MyComponents/Contact";

function App() {
  return (
    <BrowserRouter>
      <nav className="navbar">
        <h2 className="logo">Explore Nepal</h2>

        <ul className="nav-links">
          <li><Link to="/">Home</Link></li>
          <li><Link to="/destinations">Destinations</Link></li>
          <li><Link to="/packages">Packages</Link></li>
          <li><Link to="/gallery">Gallery</Link></li>
          <li><Link to="/contact">Contact</Link></li>
        </ul>
      </nav>

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/destinations" element={<Destinations />} />
        <Route path="/packages" element={<Packages />} />
        <Route path="/gallery" element={<Gallery />} />
        <Route path="/contact" element={<Contact />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;