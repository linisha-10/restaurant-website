  import React from 'react';
  import './Footer.css';
  import logo from '../../../assets/logo-red.png';
  import locationIcon from '../../../assets/icon-location-orange.png';
  import phoneIcon from '../../../assets/icon-phone-orange.png';
  import mailIcon from '../../../assets/icon-email-orange.png';
  import clockIcon from '../../../assets/icon-clock-orange.png';
  import arrowIcon from '../../../assets/icon-arrow-white.png';
  import offerIcon from '../../../assets/icon-offer-orange.png';
  import facebookIcon from '../../../assets/icon-facebook.png';
  import instagramIcon from '../../../assets/icon-instagram.png';
  import twitterIcon from '../../../assets/icon-twitter.png';
  import linkedinIcon from '../../../assets/icon-linkedin.png';
  import { Link } from "react-router-dom";

  const Footer = () => {
    return (
      <footer className="footer">
        <div className="footer-container">
          <div className="footer-col about">
    <div className="footer-logo-wrapper">
      <img src={logo} alt="Velvet Spoon" className="footer-logo" />
      <h2 className="footer-brand" style={{marginTop:"20px"}}>Velvet Spoon</h2>
    </div>
    <p className='para1'>Experience culinary excellence in an atmosphere of warmth and sophistication. Where every meal becomes a cherished memory.</p>
    

<div className="footer-social-icons">
  <a href="https://facebook.com" target="_blank" rel="noopener noreferrer">
    <img src={facebookIcon} alt="Facebook" />
  </a>
  <a href="https://instagram.com" target="_blank" rel="noopener noreferrer">
    <img src={instagramIcon} alt="Instagram" />
  </a>
  <a href="https://twitter.com" target="_blank" rel="noopener noreferrer">
    <img src={twitterIcon} alt="Twitter" />
  </a>
  <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer">
    <img src={linkedinIcon} alt="LinkedIn" />
  </a>
</div>
          </div>

          <div className="footer-col links">
            <h4>Quick Links</h4>
            <ul>
            <li><Link to="/">Home</Link></li>
      <li><Link to="/menu">Menu</Link></li>
      <li><Link to="/gallery">Gallery</Link></li>
      <li><Link to="/contact">Contact</Link></li>
      <li><Link to="/reservation">Reservation</Link></li>
      <li><Link to="/admin/login" className="admin-link">Admin Login</Link></li>          </ul>
          </div>

          <div className="footer-col contact">
            <h4>Contact Info</h4>
            <p  className="footer-hover-link" onClick={() =>
    window.open(
      "https://www.google.com/maps/search/?api=1&query=123+Culinary+Street,+Downtown+District,+New+York,+NY+10001"
    )
  }
><img src={locationIcon} alt="Location" />123 Culinary Street, Downtown District, New York, NY 10001</p>
            <p className="footer-hover-link"  onClick={() => window.open("tel:+15551234567")}><img src={phoneIcon} alt="Phone" />+1 (555) 123-4567</p>
            <p className="footer-mail"
                onClick={() => {
      window.open(
        "https://mail.google.com/mail/?view=cm&fs=1&to=info@velvetspoon.com",
        "_blank"
      );
    }}
><img src={mailIcon} alt="Mail" />info@velvetspoon.com</p>
            <div className="open-hours">
              <img src={clockIcon} alt="Hours" />
              <div >
                <strong>Hours Today</strong><br />
                <span style={{fontSize:"17px",fontFamily:"serif"}}>8:00 PM - 10:00 PM</span>
              </div>
            </div>
          </div>

          <div className="footer-col newsletter">
            <h4>Stay Updated</h4>
            <p>Subscribe to our newsletter for special offers, events, and culinary updates.</p>
            <input type="email" placeholder="Enter your email" />
            <button className="subscribe-btn">
              <img src={arrowIcon} alt="Subscribe" /> Subscribe
            </button>
            <div className="special-offer">
              <img src={offerIcon} alt="Offer" />
              <div>
                <strong className='s2'>Special Offer</strong><br />
              <p style={{fontSize:"15px"}}>Get 10% off your first reservation when you subscribe!</p> 
              </div>
            </div>
          </div>
        </div>

        <div className="footer-bottom">
          <p>© 2025 Velvet Spoon Restaurant. All rights reserved.</p>
          <div className="footer-links">
            <span className='s4'>Privacy Policy .</span>
            <span className='s4'>Terms of Service</span>
          </div>
          <p className="made-with">Made with <span role="img" aria-label="love"> 🧡</span> for food lovers</p>
        </div>
      </footer>
    );
  };

  export default Footer;
