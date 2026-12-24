import React from "react";
import { useLanguage } from "../../Data/Language/language";

export default function Contact() {
  const { lang } = useLanguage();

  return (
    <div className="container">
      <div className="row">
        <section className="contact">
          <div className="message">
            <h1>{lang === "eng" ? "Thank You!" : "Muchas Gracias"}</h1>
            <p>
              {lang === "eng"
                ? "Thank you for your trust, you are in good hands!"
                : "Gracias por tu confianza, ¡estás en buenas manos!"}
            </p>
          </div>
          <div className="contact-info">
            <span className="phone">
              {lang === "eng" ? "Phone Number" : "Número de teléfono"}: +1
              561-607-0748
            </span>
            <span className="email">
              Email: uviscleaningsolutions@gmail.com
            </span>
          </div>
        </section>
      </div>
    </div>
  );
}
