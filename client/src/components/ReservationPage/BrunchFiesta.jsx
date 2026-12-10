import React from "react";
import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import { FiCalendar, FiClock, FiCheckCircle } from "react-icons/fi";
import { GiFruitBowl } from "react-icons/gi";
import "./BrunchFiesta.css";

const BrunchFiesta = () => {
  const navigate = useNavigate();
const images = [
  "/images/brunch1.jpg",
  "/images/rolls.png",
  "/images/cannoli.png",
  "/images/tiramisu.png",
  "/images/brunch5.jpg"
];

  return (
    <div className="offer-detail-container" >
      <motion.div
        className="offer1-hero brunch-bg"
        initial={{ opacity: 0, y: -30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
      >
        <GiFruitBowl className="offer1-icon" />
        <h1 className="extra1-offer" style={{fontFamily:"serif",marginBottom:"10px",fontSize:"44px"}}>Sunday Brunch </h1>
        <p className="subtitle">30% off on weekend brunch menu</p>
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
        className="offer-content "
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
      >        <motion.section
          className="offer-section"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          viewport={{ once: true }}
        >
          <h2>What’s Included?</h2>
          <p>
            Enjoy a delicious spread of brunch classics every weekend with a
            30% discount on all items from our brunch menu.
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
          <p>Saturday & Sunday</p>
          <h2><FiClock /> Time</h2>
          <p>10:00 AM to 1:00 PM</p>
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
            <li><FiCheckCircle /> Only valid for dine-in</li>
            <li><FiCheckCircle /> Discount applicable on brunch menu only</li>
            <li><FiCheckCircle /> Cannot be clubbed with other deals</li>
          </ul>
        </motion.section>
        <motion.div
          className="reserve-button-wrapper"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ delay: 0.2, duration: 0.5 }}
          viewport={{ once: true }}
        >
<button className="reserve-now-btn" onClick={() => navigate("/reservation?offer=brunch-fiesta")}>
  Reserve Now
</button>
        </motion.div>
      </motion.div>
    </div>
  );
};

export default BrunchFiesta;
