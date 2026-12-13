import React from "react";
import navLogo from '../Assets/Uvis-logo.png';
import { Link } from "react-router-dom";

export default function Nav() {
  return (
    <div className="container">
      <div className="row">
        <nav id="nav">
          <div className="nav-logo">
            <img src={navLogo} alt="Logo" />
          </div>
          <div className="nav-links">
            <a href="/#services">Services</a>
            <a href="/#about-me">About Me</a>
            <Link to="/contact">Contact</Link>
          </div>
        </nav>
      </div>
    </div>
  );
}
