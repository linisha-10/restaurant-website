import React from "react";
import CalendarPng from "@/assets/calendar.png";
import "./ReservationCard.css";
import { useNavigate } from "react-router-dom";

const ReservationCard = () => {
  const navigate = useNavigate();
  
  return (
    <div className="reservation-card">
      <h2 className="reservation-heading">Ready To Dine With Us?</h2>
      <p className="reservation-subtext">
        Reserve your table now and experience our exceptional cuisine in a warm, welcoming atmosphere.
      </p>
      <button className="reservation-btn" onClick={() => navigate("/reservation")}>
        <img
          src={CalendarPng}
          alt="Calendar"
          className="calendar-icon"
        />
        Make Reservation
      </button>
    </div>
  );
};

export default ReservationCard;