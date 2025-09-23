import React from "react";
import { Link } from "react-router-dom";
import manoraagLogo from "../assets/manoraag.png"; // logo path

const Navbar = () => {
  return (
    <nav className="navbar">
      <div className="navbar-left">
        {/* Logo */}
        <img src={manoraagLogo} alt="Manoraag" className="logo-img" />
      </div>
      <ul className="navbar-links">
        <li>
          <Link to="/" className="hover:text-yellow-400">Home</Link>
        </li>
        <li>
          <Link to="/about" className="hover:text-yellow-400">About</Link>
        </li>
        
      </ul>
    </nav>
  );
};

export default Navbar;
