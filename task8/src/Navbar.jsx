import React from "react";
import { NavLink } from "react-router-dom";

function Navbar() {
  function getLinkClass({ isActive }) {
    return isActive ? "nav-link active" : "nav-link";
  }

  return (
    <nav className="navbar">
      <div className="nav-logo">MySite</div>
      <div className="nav-links">
        <NavLink to="/" className={getLinkClass}>Home</NavLink>
        <NavLink to="/about" className={getLinkClass}>About</NavLink>
        <NavLink to="/services" className={getLinkClass}>Services</NavLink>
        <NavLink to="/contact" className={getLinkClass}>Contact</NavLink>
        <NavLink to="/profile" className={getLinkClass}>Profile</NavLink>
      </div>
    </nav>
  );
}

export default Navbar;