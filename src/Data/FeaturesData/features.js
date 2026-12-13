import pricing from "../FeaturesData/Images/precios.jpg";
import Personalized from "../FeaturesData/Images/trato-directo.jpg";
import Fast from "../FeaturesData/Images/rapidez.jpg";
import Quality from "../FeaturesData/Images/calidad.jpg";
import Experience from "../FeaturesData/Images/experiencia.jpg";

const featuresData = [
  {
    id: 1,
    img: pricing,
    eng: {
      title: "Affordable Pricing",
      text: "Quality cleaning and construction services at fair, competitive prices.",
    },
    esp: {
      title: "Precios asequibles",
      text: "Servicios de limpieza y construcción a precios justos y competitivos.",
    },
  },
  {
    id: 2,
    img: Personalized,
    eng: {
      title: "Personalized Service",
      text: "We work directly with you to understand your needs.",
    },
    esp: {
      title: "Trato directo",
      text: "Trabajamos directamente contigo para comprender tus necesidades.",
    },
  },
  {
    id: 3,
    img: Fast,
    eng: {
      title: "Fast and Reliable",
      text: "We value your time and strive to complete every job efficiently and on schedule.",
    },
    esp: {
      title: "Rapidez y puntualidad",
      text: "Valoramos tu tiempo y nos esforzamos por completar cada trabajo de manera eficiente.",
    },
  },
  {
    id: 4,
    img: Quality,
    eng: {
      title: "Quality Work",
      text: "We pay attention to every detail to leave your spaces spotless.",
    },
    esp: {
      title: "Trabajo de calidad",
      text: "Prestamos atención a cada detalle para dejar tus espacios impecables.",
    },
  },
  {
    id: 5,
    img: Experience,
    eng: {
      title: "Over 20 Years of Experience",
      text: "Our experience in cleaning and construction allows us to provide a professional service.",
    },
    esp: {
      title: "Más de 20 años de experiencia",
      text: "Nuestra experiencia en limpieza y construcción nos permite ofrecer un servicio profesional.",
    },
  },
];

export default featuresData;
