import React from 'react'
import servicesData from "../../../Data/ServicesData/services";
import { useLanguage } from "../../../Data/Language/language";
import { useParams } from "react-router-dom";

export default function ServiceComp() {
  const { lang } = useLanguage();
  const { id } = useParams();
  const data = servicesData.find((service) => service.id === Number(id));

  return (
    <div className="container">
      <div className="row">
        <section id="service-expanded">
          <div className="before-after" key={data.id}>
            <div className="info-half">
              <h2>{lang === "eng" ? "Before" : "Antes"}</h2>
              <img src={data.imgbefore} alt="before" />
            </div>
            <div className="info-half">
              <h2>{lang === "eng" ? "After" : "Despues"}</h2>
              <img src={data.imgafter} alt="after" />
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}
