import React, { useState } from "react";
import Uvis from "../../Assets/Uvis.jpg"
import { Link } from "react-router-dom";

export default function About() {
  const [lang, setLang] = useState("eng");

  function manageLanguage() {
    if (lang === "eng") {
      setLang("esp");
    } else if (lang === "esp") {
      setLang("eng");
    }
  }

  return (
    <div className="container">
      <div className="row">
        <section id="about-me">
          <div className="about-me--header">
            <h1>{lang === "eng" ? ("About Me") : ("Acerca de Mí")}</h1>
          </div>
          <div className="about-me--content">
            <img src={Uvis} alt="About Me" />
            <div className="about-me--info">
              <div className="languages">
                <button onClick={manageLanguage}>
                  {lang === "eng" ? "Cambiar a Español" : "Change to English"}
                </button>
              </div>
              {lang === "eng" ? <h2>Hi, I'm Uvis</h2> : <h2>Hola, soy Uvis</h2>}
              {lang === "eng" ? (
                <p>
                  I am a professional cleaner with over 20 years of experience
                  in the industry. I specialize in residential and commercial
                  cleaning, providing top-notch services to my clients. My goal
                  is to ensure that every space I clean is spotless and
                  welcoming.
                </p>
              ) : (
                <p>
                  Soy una profesional de la limpieza con más de 20 años de
                  experiencia en el sector. Me especializo en la limpieza
                  residencial y comercial, ofreciendo servicios de alta calidad
                  a mis clientes. Mi objetivo es garantizar que cada espacio que
                  limpio quede impecable y acogedor.
                </p>
              )}
              <Link to="/contact">Contact</Link>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}
