  import React, { useState } from "react";
  import "./ContactUs.css";
  import addressIcon from "../../../assets/icon-location.png";
  import phoneIcon from "../../../assets/icon-phone.png";
  import emailIcon from "../../../assets/icon-email.png";
  import iconCallGreen from '../../../assets/icon-call-green.png';
  import iconCallBrown from '../../../assets/icon-call-brown.png';
  import iconCallOrange from '../../../assets/icon-call-orange.png';
  import CalendarPng from "@/assets/calendar.png";
  import { useNavigate } from "react-router-dom";

  import { FaRegClock } from "react-icons/fa";

  const ContactSection = () => {
    const [selectedDay, setSelectedDay] = useState("Tuesday");
    const navigate = useNavigate();

    const hours = [
      { day: "Monday", time: "8:00 AM - 10:00 PM" },
      { day: "Tuesday", time: "8:00 AM - 10:00 PM" },
      { day: "Wednesday", time: "8:00 AM - 10:00 PM" },
      { day: "Thursday", time: "8:00 AM - 10:00 PM" },
      { day: "Saturday", time: "10:00 AM - 10:00 PM" },
      { day: "Sunday", time: "10:00 AM - 10:00 PM" },
    ];

    return (
      <section className="contact-section">
        <div className="contact-title">
          <h2>Visit Us Today</h2>
          <p>
            Located in the heart of downtown, Velvet Spoon offers an elegant dining
            experience with convenient access and ample parking.
          </p>
        </div>

        <div className="contact-main">
          {/* Map */}
          <div className="contact-map">
            <iframe
              title="Velvet Spoon Location"
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3021.992048974348!2d-74.00597378459306!3d40.71347004519816!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zNDDCsDQyJzMxLjMiTiA3NMKwMDAnMjcuMSJX!5e0!3m2!1sen!2sus!4v1631205012345"
              width="100%"
              height="400"
              style={{ border: 0, borderRadius: "15px", display: 'block' }}
              allowFullScreen=""
              loading="lazy"
            ></iframe>
          </div>

          {/* Info + Hours */}
          <div className="contact-details">
            <section className="contact-box">
              <h2>Contact Information</h2>
              <div className="info-items">
                <div className="info-item">
                  <img src={addressIcon} alt="address" />
                  <div>
                    <strong className="contact1">Address</strong><br />
                    <p className="p1">123 Culinary Street, Downtown District, New York, NY 10001</p>
                  </div>
                </div>
                <div className="info-item">
                  <img src={phoneIcon} alt="phone" />
                  <div>
                    <strong className="contact1">Phone</strong><br />
                  <p className="p1">+1 (555) 123-4567</p>
                  </div>
                </div>
                <div className="info-item">
                  <img src={emailIcon} alt="email" />
                  <div>
                    <strong className="contact1">Email</strong><br />
                  <p className="p1"> reservation@velvetspoon@gmail.com</p> 
                  </div>
                </div>
              </div>

              <div className="call-cards">
                <div className="call-card">
                <div onClick={() => window.open("tel:+15551234567")}
    className="icon-circle"
    style={{
      backgroundColor: "#437c54",  
      width: "55px",
      height: "55px",
      borderRadius: "50%",
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      margin: "0 auto 16px",
      cursor: "pointer"
    }}
  >
    <img
      src={iconCallGreen}
      alt="Phone"
      style={{
        width: "24px",
        height: "24px",
        filter: "brightness(0) invert(1)", 
      }}
    />
  </div>
    <h4>Call Us</h4>
                  <p className="para">Speak directly with our team</p>
                </div>

                <div className="call-card">
                <div className="icon-circle"

      style={{
        backgroundColor: "#713d1a", 
        width: "55px",
        height: "55px",
        borderRadius: "50%",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        margin: "0 auto 16px",
        cursor: "pointer"
      }}
    >
      <img onClick={() =>
    window.open(
      "https://www.google.com/maps/search/?api=1&query=123+Culinary+Street,+Downtown+District,+New+York,+NY+10001"
    )
  }
    src={iconCallBrown}
        alt="Support"
        style={{
          width: "40px",
          height: "40px",
          filter: "brightness(0) invert(1)", 
        }}
      />
    </div>                
    <h4>Get Direction</h4>
      <p>Navigate to our location</p>
        </div>
        <div className="call-card" >
        <div className="icon-circle"

      style={{
        backgroundColor: "#ff6b3f", 
        width: "55px",
        height: "55px",
        borderRadius: "50%",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        margin: "0 auto 16px",
        cursor: "pointer"
      }}
    >
      <img  
    onClick={() => {
      window.open(
        "https://mail.google.com/mail/?view=cm&fs=1&to=info@velvetspoon.com",
        "_blank"
      );
    }}
        src={iconCallOrange}
        alt="Mail"
        style={{
          width: "24px",
          height: "24px",
          filter: "brightness(0) invert(1)", 
        }}
      />
    </div>                
    <h4>Email Us</h4>
    <p>Send your inquiries</p>
                </div>
              </div>
            </section>

            <div className="hours-box">
              <h3>Operating Hours</h3>
              <ul className="hours-list">
                {hours.map(({ day, time }) => (
                  <li
                    key={day}
                    className={selectedDay === day ? "highlight" : ""}
                    onClick={() => setSelectedDay(day)}
                  >
                    <span className="days">{day}</span>
                    <span className="times">{time}</span>
                  </li>
                ))}
              </ul>
              <div className="open-status">
              <FaRegClock className="status-clock" />             
              <p>
                  <strong style={{color:"black"}}>Currently Open</strong>
                  <br />
                <p className="p2">We're open until 10:00 PM today. Last seating at 9:30 PM.</p> 
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* CTA Section */}
        <div className="contact-cta">
          <h3>Ready To Dine With Us?</h3>
          <p>
            Reserve your table now and experience our exceptional cuisine in a warm, welcoming atmosphere.
          </p>
          <div className="cta-buttons">
            <button className="cta-reserve"
            onClick={() => navigate("/reservation")}>
              <span className="iconc">        
                <img
                    src={CalendarPng}
                        alt="days"
                        className="calender-icon"
                        style={{
                          width: "20px",
                          height: "19px",
                          fontWeight: "bolder",
                          filter: "brightness(0) invert(1)",
                        }}
                      />
              </span> Make Reservation
            </button>
            <button className="cta-location"
onClick={() =>
    window.open(
      "https://www.google.com/maps/search/?api=1&query=123+Culinary+Street,+Downtown+District,+New+York,+NY+10001"
    )
  }
  >
              <span className="iconc"><img src={addressIcon} alt="location" /></span> Full Location Details
            </button>
          </div>
        </div>
      </section>
    );
  };

  export default ContactSection;
