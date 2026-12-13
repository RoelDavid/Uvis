import React from "react";
import servicesData from "../../../Data/ServicesData/services.js";
import { useLanguage } from "../../../Data/Language/language.jsx";

export default function Services() {
  const { lang } = useLanguage();

  return (
    <div className="container">
      <div className="row">
        <section id="services">
          <h1>{lang === "eng" ? "Services" : "Servicios"}</h1>
          <div className="services-list">
            {servicesData.map((service) => (
              <React.Fragment key={service.id}>
                <h2>{service[lang].title}</h2>
                <div
                  className="service"
                  key={service.id}
                  style={{ backgroundImage: `url(${service[lang].imgafter})` }}
                >
                  <div className="service-info">
                    <h2>{service[lang].title}</h2>
                    <p>{service[lang].text}</p>
                  </div>
                </div>
              </React.Fragment>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}
