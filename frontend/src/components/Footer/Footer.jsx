import React from "react";
import "./Footer.css";
import { assets } from "../../assets/assets";
import { Link } from "react-router-dom";

const Footer = ({ logoSrc = assets.logo, socialIcons = [] }) => {
  const defaultSocialIcons = [
    {
      icon: assets.facebook_icon,
      name: "Facebook",
      link: "https://facebook.com",
    },
    { icon: assets.twitter_icon, name: "Twitter", link: "https://twitter.com" },
    {
      icon: assets.linkedin_icon,
      name: "LinkedIn",
      link: "https://linkedin.com",
    },
  ];

  const icons = socialIcons.length > 0 ? socialIcons : defaultSocialIcons;

  return (
    <footer className="footer" id="footer">
      <div className="footer-container">
        <div className="footer-top">
          <Link to="/" className="footer-logo">
            <img src={logoSrc} alt="Logo" />
          </Link>
          <div className="footer-links">
            <div className="footer-links-column">
              <h3>Menu</h3>
              <ul>
                <li>
                  <a href="#">Home</a>
                </li>
                <li>
                  <a href="#">About Us</a>
                </li>
                <li>
                  <a href="#">Services</a>
                </li>
                <li>
                  <a href="#">Products</a>
                </li>
              </ul>
            </div>
            <div className="footer-links-column">
              <h3>Support</h3>
              <ul>
                <li>
                  <a href="#">FAQ</a>
                </li>
                <li>
                  <a href="#">Contact Us</a>
                </li>
                <li>
                  <a href="#">Privacy Policy</a>
                </li>
                <li>
                  <a href="#">Terms of Service</a>
                </li>
              </ul>
            </div>
            <div className="footer-links-column">
              <h3>Get in Touch</h3>
              <p>Email: info@example.com</p>
              <p>Phone: +1 (123) 456-7890</p>
              <p>Address: 123 Street Name, City, Country</p>
            </div>
          </div>
        </div>

        <div className="footer-bottom">
          <div className="footer-social">
            {icons.map((social, index) => (
              <a
                key={index}
                href={social.link}
                target="_blank"
                rel="noopener noreferrer"
                className="social-icon-link"
              >
                <img
                  src={social.icon}
                  alt={social.name}
                  className="social-icon"
                />
              </a>
            ))}
          </div>
          <div className="footer-app-download">
            <p>Download our app:</p>
            <div className="app-buttons">
              <a href="#" className="app-button">
                <img src={assets.app_store} alt="App Store" />
              </a>
              <a href="#" className="app-button">
                <img src={assets.play_store} alt="Play Store" />
              </a>
            </div>
          </div>
          <div className="footer-copyright">
            <p>
              &copy; {new Date().getFullYear()} Your Company. All rights
              reserved.
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
