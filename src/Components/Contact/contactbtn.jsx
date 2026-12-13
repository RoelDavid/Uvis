import React from 'react'
import { Link } from 'react-router-dom'
import contactImg from '../../Components/Assets/icon design.png'

export default function ContactBtn() {
  function scrollToTop() {
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  }

  return (
      <Link to="/contact" className="sticky-button" onClick={scrollToTop}>
        <img src={contactImg} alt="Contact" />
      </Link>
  );
}