  import React from "react";
  import "./ContactPage.css";
  import OperatingHours from "../OperatingHours/OperatingHours"
  import {  FaPhoneAlt, FaEnvelope, FaLocationArrow } from "react-icons/fa";
  import Location from "../../../assets/gps.png";
  import PhoneOutline from "../../../assets/telephone.png";
  import EmailOutline from "../../../assets/email.png";
  import Externallink from "../../../assets/external-link.png";


  const hours = [
    { day: "Monday", time: "8:00 AM - 10:00 PM" },
    { day: "Tuesday", time: "8:00 AM - 10:00 PM", today: true },
    { day: "Wednesday", time: "8:00 AM - 10:00 PM" },
    { day: "Thursday", time: "8:00 AM - 10:00 PM" },
    { day: "Friday", time: "8:00 AM - 10:00 PM" },
    { day: "Saturday", time: "10:00 AM - 10:00 PM" },
    { day: "Sunday", time: "10:00 AM - 10:00 PM" },
  ];
  const ContactPage = () => {
    return (

      <><div className="contact-wrapper">
        <div className="contact-page">
          <div className="contact-hero">
            <h1>Visit Velvet Spoon</h1>
            <p>
              Find us in the heart of downtown. We’re here to serve you exceptional
              dining experiences and answer all your question
            </p>
          </div>

  <div id="mapSection" className="location-section" style={{ marginTop: "90px" }}>
            <h2>Our Location</h2>
            <p>
              Located in the vibrant downtown district with easy access to public
              transportation
            </p>

            <div className="map-container">
              <iframe
                title="Velvet Spoon Location"
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3021.835025056533!2d-74.00721518459383!3d40.71277527933026!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x89c25a19bf0b7e79%3A0xbcb95fa6d2e1e1aa!2sFulton%20St%2C%20New%20York%2C%20NY%2010006%2C%20USA!5e0!3m2!1sen!2sin!4v1686837192746!5m2!1sen!2sin"
                width="100%"
                height="350"
                style={{ border: 0, borderRadius: "12px" }}
                allowFullScreen=""
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              ></iframe>
            </div>
          </div>
        </div>

        <section className="get-in-touch">
          <h2>
            Get In  Touch
          </h2>
          <p>Multiple ways to reach us. Choose what works best for you</p>

          <div className="contact-cards">
            <div className="contact-card">
              <div className="icon-circle">
          <img src={Location} alt="Location Icon" className="location-icon" style={{width:"18px",height:"26px", filter: "invert(24%) sepia(70%) saturate(746%) hue-rotate(8deg) brightness(97%) contrast(91%)" }}/>
              </div>
              <h3>Visit Us</h3>
              <p>
                123 Culinary Avenue, Downtown District,
                <br />
                New York, NY 10001
              </p>
  <button
    className="contact-btn"
    onClick={() => {
      const section = document.getElementById("mapSection");
      if (section) {
        section.scrollIntoView({ behavior: "smooth" });
      }
    }}
  >
    <img src={Externallink} alt="Location Icon" className="location-icon" style={{width:"15px",height:"15px" ,filter: "brightness(0) invert(1)" }}/>
    Get Direction
  </button>
            </div>

            <div className="contact-card">
              <div className="icon-circle">
              <img src={PhoneOutline} alt="Location Icon" className="location-icon" style={{width:"25px",height:"25px", filter: "invert(24%) sepia(70%) saturate(746%) hue-rotate(8deg) brightness(97%) contrast(91%)" }}/>

              </div>
              <h3>Call Us</h3>
              <p>+1 (555) 123-5467</p>
  <button
    className="contact-btn"
    onClick={() => {
      window.location.href = "tel:+15551235467";
    }}
  >
    <img src={PhoneOutline} alt="Phone Icon" className="location-icon" style={{width:"15px",height:"15px", filter: "brightness(0) invert(1)" }}/>
    Call Now
  </button>
            </div>

            <div className="contact-card">
              <div className="icon-circle">
              <img src={EmailOutline} alt="Location Icon" className="location-icon" style={{width:"25px",height:"25px" ,filter: "invert(24%) sepia(70%) saturate(746%) hue-rotate(8deg) brightness(97%) contrast(91%)" }}/>

              </div>
              <h3>Email Us</h3>
              <p>info@velvetspoon.com</p>
  <button
    className="contact-btn"
    onClick={() => {
      window.open(
        "https://mail.google.com/mail/?view=cm&fs=1&to=info@velvetspoon.com",
        "_blank"
      );
    }}
    style={{ display: "flex", alignItems: "center", gap: "8px" }}
  >
    <img
      src={EmailOutline}
      alt="Email Icon"
      className="location-icon"
      style={{
        width: "15px",
        height: "15px",
        filter: "brightness(0) invert(1)",
      }}
    />
    Send Email
  </button>
            </div>
          </div>
        </section>
      </div>
      <OperatingHours/> </>
    );
  };

  export default ContactPage;
