import React from 'react'
import footerLogo from '../Assets/Uvis-logo.png';

export default function Footer() {
  return (
    <footer>
      <a className="footer-logo" href="#about-me">
        <img src={footerLogo} alt="Logo" />
      </a>
      <p>&copy; 2026 All rights reserved.</p>
      <p>Website made by Roel D. Napoles</p>
    </footer>
  );
}
