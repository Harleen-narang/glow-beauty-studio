import "./Footer.css";
import business from "../data/business";
function Footer() {
  return (
    <footer className="footer">
      <div className="footer-container">

        <div className="footer-brand">
          <a href="#home" className="footer-logo">
            {business.name}
          </a>

          <p>
            Beauty, confidence, and self-care.
            We are here to help you look and feel your best.
          </p>

          <a
            href="https://wa.me/${business.whatsapp}`}"
            target="_blank"
            rel="noopener noreferrer"
            className="footer-whatsapp"
          >
            Chat with us on WhatsApp
          </a>
        </div>

        <div className="footer-column">
          <h4>Quick Links</h4>

          <a href="#home">Home</a>
          <a href="#about">About Us</a>
          <a href="#services">Services</a>
          <a href="#gallery">Gallery</a>
          <a href="#contact">Contact</a>
        </div>

        <div className="footer-column">
          <h4>Our Services</h4>

          <a href="#services">Hair Styling</a>
          <a href="#services">Facial & Skin Care</a>
          <a href="#services">Bridal Makeup</a>
          <a href="#services">Manicure & Pedicure</a>
          <a href="#services">Hair Coloring</a>
        </div>

        <div className="footer-column">
          <h4>Contact</h4>

         <p>{business.phone}</p>
        <p> {business.address}</p>
          <p>Mon - Sun</p>
          <p>10:00 AM - 8:00 PM</p>
        </div>

      </div>

      <div className="footer-bottom">
        <p>
          © {new Date().getFullYear()} Glow Beauty Studio.
          All rights reserved.
        </p>

        <p>
          Designed with care.
        </p>
      </div>
    </footer>
  );
}

export default Footer;