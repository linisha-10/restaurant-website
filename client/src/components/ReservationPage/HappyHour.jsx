import React from "react";
import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import { FiCalendar, FiClock, FiCheckCircle } from "react-icons/fi";
import "./HappyHour.css";
import {  FaCocktail } from "react-icons/fa";
const OfferDetails = () => {
  const navigate = useNavigate();
const images = [
 "/images/cocktail1.jpg",
     "/images/cocktail7.jpg",
      "/images/cocktail6.jpg",
    "/images/cocktail3.jpg",
       "/images/cocktail4.jpg",

    "/images/appetizer1.jpg",
    "/images/cocktail2.jpg",
     "/images/cocktail8.jpg",

    "/images/appetizer2.jpg", 
      "/images/cocktail5.jpg",


];

  return (
    <div className="offer-detail-container">
      <motion.div
        className="offer-hero"
        initial={{ opacity: 0, y: -30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
      >
<FaCocktail className="offer1-icon" /> 
<h1 className="extra1-offer">Happy Hour Special</h1>
        <p className="subtitle">50% off on appetizers and cocktails</p>
      </motion.div>


<div className="happy-hour-slider">
  <div className="slider-track">
    {[...images, ...images].map((src, index) => (
      <div key={index} className="gallery-card">
        <img src={src} alt={`Slide ${index + 1}`} />
      </div>
    ))}
  </div>
</div>
      <motion.div
        className="offer-content"
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
      >
        <motion.section
          className="offer-section"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          viewport={{ once: true }}
        >
          <h2>What’s the Deal?</h2>
          <p>
            Unwind with us after a long day. Enjoy 50% off on selected
            appetizers and refreshing cocktails every weekday evening.
          </p>
        </motion.section>
        <motion.section
          className="offer-section"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          viewport={{ once: true }}
        >
          <h2><FiCalendar /> Valid Days</h2>
          <p>Monday to Friday</p>
          <h2><FiClock /> Time</h2>
          <p>4:00 PM to 6:00 PM</p>
        </motion.section>
        <motion.section
          className="offer-section"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          viewport={{ once: true }}
        >
          <h2>Terms & Conditions</h2>
          <ul>
            <li><FiCheckCircle /> Dine-in only</li>
            <li><FiCheckCircle /> Not valid with other offers</li>
            <li><FiCheckCircle /> Selected menu items only</li>
          </ul>
        </motion.section>
        <motion.div
          className="reserve-button-wrapper"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ delay: 0.2, duration: 0.5 }}
          viewport={{ once: true }}
        >
          <button
            className="reserve-btn"
            onClick={() => navigate("/reservation?offer=happy-hour")}
          >
            Reserve Now
          </button>
        </motion.div>
      </motion.div>
    </div>
  );
};

export default OfferDetails;
