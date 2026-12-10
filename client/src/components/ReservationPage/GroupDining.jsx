import React from "react";
import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import { FiCalendar, FiClock, FiCheckCircle } from "react-icons/fi";
import "./HappyHour.css"; 
import "./GroupDining.css";

const GroupDining = () => {
  const navigate = useNavigate();

  return (
    <div className="offer-detail-container">
      <motion.div
        className="offer-hero"
        style={{
          background: "linear-gradient(135deg, #105447ff, #74dec2ff)", 
          color: "#1f3f3d",
        }}
        initial={{ opacity: 0, y: -30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
      >
 <img style={{width:"100px",height:"100px",filter:"brightness(0) invert(1)"}}
    src="/images/group-dining-icon.png"
    alt="Group Dining"
  />        <h1 className="extra1-offer" style={{color:"white"}}>Group Dining</h1>
        <p className="subtitle" style={{color:"white"}}>15% off for parties of 8 or more</p>
      </motion.div>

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
            Celebrate with friends or family and save more! Get 15% off when dining in with a group of 8 or more people.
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
          <p>All days</p>
          <h2><FiClock /> Time</h2>
          <p>12:00 PM to 10:00 PM</p>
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
            <li><FiCheckCircle /> Reservation required for discount</li>
            <li><FiCheckCircle /> Minimum 8 guests per group</li>
            <li><FiCheckCircle /> Dine-in only, no takeaways</li>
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
  className="group-dining-reserve-btn"
  onClick={() => navigate("/reservation?offer=group-dining")}
>
  Reserve Now
</button>
        </motion.div>
      </motion.div>
    </div>
  );
};

export default GroupDining;
