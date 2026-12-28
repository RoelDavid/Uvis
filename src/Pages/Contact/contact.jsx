import React from "react";
import { useLanguage } from "../../Data/Language/language";

export default function Contact() {
  const { lang } = useLanguage();

  return (
    <div className="container">
      <div className="row">
        <section className="contact">
          <div className="message">
            <h1>{lang === "eng" ? "Thank You!" : "¡Muchas Gracias!"}</h1>

            <p>
              {lang === "eng"
                ? "Thank you for your trust, you are in good hands!"
                : "Gracias por tu confianza, ¡estás en buenas manos!"}
            </p>
          </div>

          <div className="contact-info">
            <div className="contact-cards">
              <div className="contact-card">
                <h2>{lang === "eng" ? "Call Us" : "Llámanos"}</h2>
                <p>
                  {lang === "eng"
                    ? "Speak directly with our team."
                    : "Habla directamente con nuestro equipo."}
                </p>
                <a href="tel:+15616070748">
                  {lang === "eng" ? "Call Now" : "Llamar ahora"}
                </a>
              </div>

              <div className="contact-card">
                <h2>{lang === "eng" ? "Email Us" : "Escríbenos"}</h2>
                <p>
                  {lang === "eng"
                    ? "Send us your questions or request a quote."
                    : "Envíanos tus preguntas o solicita una cotización."}
                </p>
                <a href="mailto:uviscleaningsolutions@gmail.com">
                  {lang === "eng" ? "Send Email" : "Enviar correo"}
                </a>
              </div>

              <div className="contact-card">
                <h2>{lang === "eng" ? "Text Us" : "Mensaje de texto"}</h2>
                <p>
                  {lang === "eng"
                    ? "Send us a quick text message."
                    : "Envíanos un mensaje de texto."}
                </p>
                <a href="sms:+15616070748">
                  {lang === "eng" ? "Send Text" : "Enviar mensaje"}
                </a>
              </div>

              <div className="contact-card">
                <h2>WhatsApp</h2>
                <p>
                  {lang === "eng"
                    ? "Chat directly with our team."
                    : "Chatea directamente con nuestro equipo."}
                </p>
                <a
                  href="https://wa.me/15616070748"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  {lang === "eng" ? "Open WhatsApp" : "Abrir WhatsApp"}
                </a>
              </div>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}
