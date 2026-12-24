import React from "react";
import Uvis from "../../Assets/Uvis.jpg";
import { Link } from "react-router-dom";
import { useLanguage } from "../../../Data/Language/language";

export default function About() {
  const { lang } = useLanguage();
  
  return (
    <div className="container">
      <div className="row">
        <section id="about-me">
          <div className="about-me--header">
            <h1>{lang === "eng" ? "About Us" : "Acerca de Nosotros"}</h1>
          </div>
          <div className="about-me--content">
            <img
              src={Uvis}
              alt={
                lang === "eng"
                  ? "Uvis, founder of Uvis Cleaning Solutions"
                  : "Uvis, fundadora de Uvis Cleaning Solutions"
              }
            />
            <div className="about-me--info">
              <div className="languages"></div>
              {lang === "eng" ? <h2>Hi, I'm Uvis</h2> : <h2>Hola, soy Uvis</h2>}
              {lang === "eng" ? (
                <p>
                  Together with my husband Oscar, we are cleaning and
                  construction professionals with over 20 years of experience in
                  the industry. We specialize in residential and commercial
                  services, offering high-quality services to our clients. Our
                  goal is to ensure that every space is spotless and welcoming.
                </p>
              ) : (
                <p>
                  Y junto a mi esposo Oscar somos profesionales de la limpieza y
                  la construcción con más de 20 años de experiencia en el
                  sector. Nos especializamos en el ámbito residencial y
                  comercial, ofreciendo servicios de alta calidad a nuestros
                  clientes. El objetivo es garantizar que cada espacio quede
                  impecable y acogedor.
                </p>
              )}
              <Link to="/contact">
                {lang === "eng" ? "Contact" : "Contacto"}
              </Link>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}
