import React from "react";
import { NavLink, Outlet } from "react-router-dom";

function Services() {
  function getSubLinkClass({ isActive }) {
    return isActive ? "sub-link active" : "sub-link";
  }

  return (
    <div className="page-content">
      <h1>Our Services</h1>
      <p>We offer the following services. Click a tab below to learn more.</p>

      <div className="sub-nav">
        <NavLink to="/services/web-development" className={getSubLinkClass}>
          Web Development
        </NavLink>
        <NavLink to="/services/app-development" className={getSubLinkClass}>
          App Development
        </NavLink>
        <NavLink to="/services/ui-ux-design" className={getSubLinkClass}>
          UI/UX Design
        </NavLink>
      </div>

      <div className="sub-page-area">
        <Outlet />
      </div>
    </div>
  );
}

export default Services;