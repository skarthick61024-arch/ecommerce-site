import React from "react";
import { Link } from "react-router-dom";
import "./Footer.css";

export const Footer = () => {
  return (
    <footer className="footer">
      <div className="footer-left">
        <div className="footer-logo">
          <img src="/logo_big.png" alt="ShopEasy Logo" />
          <p>ShopEasy</p>
        </div>
        <p className="footer-desc">
          ShopEasy is an e-commerce website that sells fashion products. We are
          committed to providing our customers with the best shopping experience.
        </p>
      </div>

      <ul className="footer-links">
        <li>
          <Link to="">Company</Link>
        </li>
        <li>
          <Link to="">Products</Link>
        </li>
        <li>
          <Link to="">Offices</Link>
        </li>
        <li>
          <Link to="">About</Link>
        </li>
        <li>
          <Link to="">Contact</Link>
        </li>
      </ul>

      <div className="footer-social">
        <div className="social-item">
          <img src="/instagram1.png" alt="Instagram" />
          <p>Follow us on Instagram</p>
        </div>
        <div className="social-item">
          <img src="/pintester1_icon.png" alt="Pinterest" />
          <p>Follow us on Pinterest</p>
        </div>
        <div className="social-item">
          <img src="/whatsapp.png" alt="WhatsApp" />
          <p>Chat with us on WhatsApp</p>
        </div>
      </div>

      <div className="footer-copyright">
        <hr />
        <p>© 2025 ShopEasy. All rights reserved.</p>
      </div>
    </footer>
  );
};

export default Footer;
