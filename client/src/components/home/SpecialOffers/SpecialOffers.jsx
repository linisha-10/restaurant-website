  import React from "react";
  import "./SpecialOffers.css";
  import clock from "../../../assets/clock.png";
  import brunch from "../../../assets/brunch.png";
  import group from "../../../assets/group.png";
  import calendarIcon from "../../../assets/calendar-days.png"; 
  import { useNavigate } from "react-router-dom";



  const SpecialOffers = () => {
    const navigate = useNavigate();

    return (
      <section className="special-offers">
        <h2>Special Offers</h2>
        <div className="offer-cards">
          <div className="offer-card" onClick={()=>navigate("/offers/happy-hour")}>
            <div className="offer-icon" style={{ backgroundColor: "#ff6633" }}>
              <img src={clock} alt="Clock" />
            </div>
            <h3>Happy Hour Special</h3>
            <p>50% off selected appetizers and cocktails</p>
            <p>Monday - Friday, 4:00 PM - 6:00 PM</p>
          </div>
          <div className="offer-card" onClick={()=>navigate("/offers/brunch")}>
            <div className="offer-icon" style={{ backgroundColor: "#d19a64" }}>
              <img src={brunch} alt="Brunch" />
            </div>
            <h3>Sunday Brunch</h3>
            <p>Unlimited mimosas with brunch menu</p>
            
            <p>Sundays, 10:00 AM - 3:00 PM</p>
          </div>
          <div className="offer-card" onClick={()=>navigate("/offers/group-dining")}>
            <div className="offer-icon" style={{ backgroundColor: "#2c665d" }}>
              <img src={group} alt="Group Dining" />
            </div>
            <h3>Group Dining</h3>
            <p>15% off for parties of 8 or more</p>
            <p>Available daily with reservation</p>
          </div>
        </div>
        <button className="reserve-button" onClick={() => navigate("/reservation")}>
          <img src={calendarIcon} alt="Calendar" />
          Make Reservation
        </button>
      </section>
    );
  };

  export default SpecialOffers;
