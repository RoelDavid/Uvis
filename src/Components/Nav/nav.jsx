import React from "react";
import navLogo from '../Assets/Uvis-logo.png';
import { Link } from "react-router-dom";
import { useLanguage } from "../../Data/Language/language";

export default function Nav() {
  const { lang, toggleLanguage } = useLanguage();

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
            <Link to="/contact">{lang === "eng" ? "Contact" : "Contacto"}</Link>
            <button onClick={toggleLanguage}>
              {lang === "eng" ? "Cambiar a Español" : "Change to English"}
            </button>
          </div>
        </nav>
      </div>
    </div>
  );
}
