import React, { useState } from "react";
import Uvis from "../../Assets/Uvis.jpg"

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
        <section className="about-me">
          <div className="about-me--header">
            <h1>About Me</h1>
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
                <p>texto en construcción</p>
              )}
              <a href="/contact">Contact</a>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}
