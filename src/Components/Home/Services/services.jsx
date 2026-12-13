import React from "react";
import foto from "../../Assets/Uvis-logo.png";

export default function Services() {
  return (
    <div className="container">
      <div className="row">
        <section id="services">
          <h1>Services</h1>
          <div className="services-list">
            <div className="service">
              <div className="service-info service-half">
                <h2>Service</h2>
                <p>
                  Text Text Text Text Text Text Text Text Text Text Text Text
                  Text Text Text Text!
                </p>
              </div>
              <div className="service-img service-half">
                <img src={foto} alt="Uvis logo" />
              </div>
            </div>
            <div className="service">
              <div className="service-info service-half">
                <h2>Service</h2>
                <p>
                  Text Text Text Text Text Text Text Text Text Text Text Text
                  Text Text Text Text!
                </p>
              </div>
              <div className="service-img service-half">
                <img src={foto} />
              </div>
            </div>
            <div className="service">
              <div className="service-info service-half">
                <h2>Service</h2>
                <p>
                  Text Text Text Text Text Text Text Text Text Text Text Text
                  Text Text Text Text!
                </p>
              </div>
              <div className="service-img service-half">
                <img src={foto} />
              </div>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}
