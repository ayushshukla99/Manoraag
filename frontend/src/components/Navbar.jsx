import React from "react";
import manoraagLogo from "../assets/manoraag.png"; // logo path

const Navbar = () => {
  return (
    <nav className="navbar">
      <div className="navbar-left">
        {/* Logo */}
        <img src={manoraagLogo} alt="Manoraag" className="logo-img" />
      </div>
      <ul className="navbar-links">
        <li>Home</li>
        <li>About</li>
        <li>Settings</li>
      </ul>
    </nav>
  );
};

export default Navbar;
