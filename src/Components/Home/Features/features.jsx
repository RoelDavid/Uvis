import React from 'react'
import featuresData from '../../../Data/FeaturesData/features.js';
import { useLanguage } from '../../../Data/Language/language.jsx';

export default function Features() {
  const { lang } = useLanguage();
  
  return (
    <div className="container">
      <div className="row">
        <section id="features">
          <h1>
            {lang === "eng" ? "Why Us?" : "Por que Nosotros?"}
            alt=
            {lang === "eng"
              ? "Why Choose Uvis Cleaning Solutions?"
              : "¿Por qué elegir Uvis Cleaning Solutions?"}
          </h1>
          <div className="feature-list">
            {featuresData.map((elem, id) => (
              <div className="feature" key={elem.id}>
                <img src={elem.img} alt="Professional cleaning service" />
                <div className="feature-info">
                  <h3>{elem[lang].title}</h3>
                  <p>{elem[lang].text}</p>
                </div>
              </div>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}
