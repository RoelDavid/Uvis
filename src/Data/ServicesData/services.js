import garden0 from "./Images/Garden-0.jpeg";
import garden1 from "./Images/Garden-1.jpeg";
import floor0 from "./Images/Floor-0.jpeg";
import floor1 from "./Images/Floor-1.jpeg";

const servicesData = [
  {
    id: 1,
    eng: {
      title: "Improve your Garden",
      description: "Professional garden maintenance and cleaning services.",
      imgbefore: garden0,
      imgafter: garden1,
      text: "Transform your garden into a beautiful, inviting outdoor space! 🌿 We’ll refresh, clean, and enhance your yard to bring out its full potential. Let us make your garden look its best!",
    },
    esp: {
      title: "Mejora tu jardín",
      description:
        "Servicios profesionales de mantenimiento y limpieza de jardines.",
      imgbefore: garden0,
      imgafter: garden1,
      text: "¡Transformamos tu jardín en un espacio exterior hermoso y acogedor! 🌿 Renovamos, limpiamos y mejoramos tu patio para aprovechar todo su potencial.",
    },
  },
  {
    id: 2,
    eng: {title: "Repair and Clean your Floor",
    description: "Comprehensive office and business cleaning solutions.",
    imgbefore: floor0,
    imgafter: floor1,
    text: "Upgrade your floors with professional installation and repair! 🏡 From fixing damaged surfaces to creating beautiful new floors, we’ll help transform your space with quality craftsmanship and lasting results.",},
    esp: {
      title: "Reparar y limpiar tus pisos",
      description:
        "Soluciones integrales de limpieza para oficinas y negocios.",
      imgbefore: floor0,
      imgafter: floor1,
      text: "¡Mejora tus pisos con servicios profesionales de instalación y reparación! 🏡 Desde reparar superficies dañadas hasta instalar pisos nuevos, transformamos tu espacio con un trabajo de calidad y resultados duraderos.",
    },
  },
];

export default servicesData;
