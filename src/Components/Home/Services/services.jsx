import React from "react";
import servicesData from "../../../Data/ServicesData/services.js";

export default function Services() {
  return (
    <div className="container">
      <div className="row">
        <section id="services">
          <h1>Services</h1>
          <div className="services-list">
            {servicesData.map((service) => (
              <>
                <h2>{service.title}</h2>
                <div
                  className="service"
                  key={service.id}
                  style={{ backgroundImage: `url(${service.imgafter})` }}
                >
                  <div className="service-info">
                    <h2>{service.title}</h2>
                    <p>{service.text}</p>
                  </div>
                </div>
              </>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}
