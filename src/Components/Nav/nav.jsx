import React from "react";
import navLogo from '../Assets/Uvis-logo.png';
import { Link } from "react-router-dom";

export default function Nav() {
 const lang = localStorage.getItem("language") || "eng";

  return (
    <div className="container">
      <div className="row">
        <nav id="nav">
          <div className="nav-logo">
            <img src={navLogo} alt="Logo" />
          </div>
          <div className="nav-links">
            <a href="/#services">{lang === "eng" ? "Services" : "Servicios"}</a>
            <a href="/#about-me">{lang === "eng" ? "About me" : "Sobre mí"}</a>
            <Link to="/contact">
              {lang === "eng" ? "Contact" : "Contacto"}
            </Link>
          </div>
        </nav>
      </div>
    </div>
  );
}
