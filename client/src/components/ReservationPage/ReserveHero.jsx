import React, { useState } from "react";
import "./ReserveHero.css";
import PhoneOutline from "../../assets/telephone.png";
import EmailOutline from "../../assets/email.png";
import ClockOutline from "../../assets/clockoutline.png";
import ArrowOutline from "../../assets/arrow1.png";
import { toast, ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import {
  FaClock,
  FaUser,
  FaPhoneAlt,
  FaEnvelope
} from "react-icons/fa";
import { FaChevronRight, FaChevronLeft } from "react-icons/fa";
import CalendarBrown from "../../assets/brown-calendar.png";
import CrossBrown from "../../assets/brown-cancel.png";
import ForkBrown from "../../assets/brown-cutlery.png";
import GiftBrown from "../../assets/brown-gift-box.png";
import ArrowBrown from "../../assets/brown-down-arrow.png";
import { useLocation } from "react-router-dom";

const ReservationStep1 = () => {
  const location = useLocation();
  const params = new URLSearchParams(location.search);
  const offerKey = params.get("offer");

  const offerMap = {
    "happy-hour": {
      title: "Happy Hour Special",
      description: "50% off Appetizers & Cocktails",
    },
    "group-dining": {
      title: "Group Dining",
      description: "15% off for Groups of 8+ people",
    },
    "brunch-fiesta": {
      title: "Sunday Brunch",
      description: "Unlimited mimosas with brunch menu",
    }
  };

  const [time, setTime] = useState("");
  const [selectedDate, setSelectedDate] = useState(null);
  const [selectedGuests, setSelectedGuests] = useState(null);
  const [showDetailsForm, setShowDetailsForm] = useState(false);
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [currentMonth, setCurrentMonth] = useState(new Date().getMonth());
  const [currentYear, setCurrentYear] = useState(new Date().getFullYear());
  const [successMsg, setSuccessMsg] = useState("");
  const [availabilityStatus, setAvailabilityStatus] = useState(null);
  const [availabilityMessage, setAvailabilityMessage] = useState("");
  const [remainingTables, setRemainingTables] = useState(0);
  const [showAvailabilityPopup, setShowAvailabilityPopup] = useState(false);
  const [showGroupDiningError, setShowGroupDiningError] = useState(false);
  const [activeStep, setActiveStep] = useState(1);
  const [selectedOffer, setSelectedOffer] = useState(offerMap[offerKey] || null);  

  const monthNames = [
    "January", "February", "March", "April", "May", "June",
    "July", "August", "September", "October", "November", "December"
  ];

  const availability = {
    "2025-06-05": "limited",
    "2025-06-09": "unavailable",
    "2025-06-12": "limited",
    "2025-06-18": "unavailable",
    "2025-06-20": "limited",
    "2025-06-22": "available",
    "2025-06-24": "selected",
    "2025-06-25": "unavailable",
    "2025-07-10": "limited",
    "2025-07-15": "unavailable"
  };

  const getDaysInMonth = (month, year) => new Date(year, month + 1, 0).getDate();
  const getStartDay = (month, year) => new Date(year, month, 1).getDay();

  const handleNextMonth = () => {
    if (currentMonth === 11) {
      setCurrentMonth(0);
      setCurrentYear(prev => prev + 1);
    } else {
      setCurrentMonth(prev => prev + 1);
    }
  };

  const handlePrevMonth = () => {
    if (currentMonth === 0) {
      setCurrentMonth(11);
      setCurrentYear(prev => prev - 1);
    } else {
      setCurrentMonth(prev => prev - 1);
    }
  };

  const checkAvailability = async (guests, date) => {
    if (!guests || !date) {
      setAvailabilityMessage("Please select both date and table size.");
      setAvailabilityStatus("error");
      setShowDetailsForm(false);
      return;
    }

    const formattedDate = `${currentYear}-${(currentMonth + 1).toString().padStart(2, "0")}-${date.toString().padStart(2, "0")}`;

    const res = await fetch("http://localhost:5000/api/reservations/check-availability", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ date: formattedDate, tableSize: guests })
    });

    const data = await res.json();

    if (data.error) {
      setAvailabilityMessage("Something went wrong.");
      setAvailabilityStatus("error");
      setShowDetailsForm(false);
      setShowAvailabilityPopup(true); 
    } else if (data.available) {
      setAvailabilityMessage(`Table available for ${guests} guests on ${formattedDate}. Proceed to next step.`);
      setAvailabilityStatus("available");
      setRemainingTables(data.availableCount);
      setShowDetailsForm(false);
      setShowAvailabilityPopup(false); 
    } else {
      setAvailabilityMessage(`No tables available for ${guests} guests on ${formattedDate}. Please Choose another Party Size`);
      setAvailabilityStatus("unavailable");
      setShowDetailsForm(false);
      setShowAvailabilityPopup(true); 
    }
  };

  const handleContinue = () => {
    if (selectedOffer?.title === "Group Dining" && selectedGuests < 8) {
      setShowGroupDiningError(true);
      return;
    }

    if (availabilityStatus === "available") {
      setShowDetailsForm(true);
      setActiveStep(2);
    } else {
      setShowAvailabilityPopup(true);
    }
  };

  const handleSelect = (count) => {
    setSelectedGuests(count);
    if (selectedDate) checkAvailability(count, selectedDate);
  };

  const renderDays = () => {
    const days = [];
    const totalDays = getDaysInMonth(currentMonth, currentYear);
    const startDay = getStartDay(currentMonth, currentYear);

    for (let i = 0; i < startDay; i++) {
      days.push(<div key={`empty-${i}`} className="day empty"></div>);
    }

    for (let i = 1; i <= totalDays; i++) {
      const key = `${currentYear}-${(currentMonth + 1).toString().padStart(2, "0")}-${i.toString().padStart(2, "0")}`;
      const status = availability[key] || "available";
      const isSelected = selectedDate === i;

      days.push(
        <div
          key={i}
          className={`day ${status} ${isSelected ? "selected" : ""}`}
          onClick={() => {
            setSelectedDate(i);
            if (selectedGuests) checkAvailability(selectedGuests, i);
          }}
        >
          {i}
        </div>
      );
    }

    return days;
  };

  const handleSubmit = async () => {
    const formattedDate = `${currentYear}-${(currentMonth + 1)
      .toString()
      .padStart(2, "0")}-${selectedDate.toString().padStart(2, "0")}`;
  
    const reservationData = {
      name,
      phone,
      email,
      date: formattedDate,
      time,
      guests: selectedGuests,
      offer: selectedOffer
    };
  
    try {
      const response = await fetch("http://localhost:5000/api/reservations", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(reservationData)
      });
  
      if (response.ok) {
        const data = await response.json();
        setSuccessMsg(
          `Successfully reserved your table on ${formattedDate}. Remaining tables: ${remainingTables}`
        );
        setShowDetailsForm(false);
        setName("");
        setPhone("");
        setEmail("");
        setTime("");
        setAvailabilityMessage("");
        setAvailabilityStatus(null);
        setActiveStep(3);
      } else {
        const error = await response.json();
        setShowAvailabilityPopup(true);
        setAvailabilityMessage("Reservation failed: " + error.message);
      }
    } catch (err) {
      console.error("Submission error:", err);
      setShowAvailabilityPopup(true);
      setAvailabilityMessage("Something went wrong while submitting your reservation.");
    }
  };
  
  const guestOptions = [
    { count: 1, label: "Bar Seating" },
    { count: 2, label: "Intimate Table" },
    { count: 3, label: "Small Table" },
    { count: 4, label: "Standard Table" },
    { count: 5, label: "Large Table" },
    { count: 6, label: "Large Table" },
    { count: 7, label: "Group Table" },
    { count: 8, label: "Group Table" }
  ];

  return (
    <div>
      {/* Reserve Hero Section */}
      <section className="reserve-hero">
        <div className="container">
          <h1>Reserve Your Table</h1>
          <p>
            Secure your dining experience at Velvet Spoon. Choose your preferred date,
            time, and table to enjoy our exceptional cuisine.
          </p>
          <div className="reservation-features">
            <div className="feature"><h2>24/7</h2><span>Online Booking</span></div>
            <div className="feature"><h2>2hrs</h2><span>Dining Duration</span></div>
            <div className="feature"><h2>Free</h2><span>Cancellation</span></div>
          </div>
        </div>
      </section>

      {/* Step Row */}
      <div className="step-policies-row">
        <div className="stepper-policies-wrapper">
          {/* Stepper on Left */}
          <div className="reservation-step-wrapper">
            <div className="stepper">
              <div className="step-container">
                <div className={`step ${activeStep === 1 ? "active" : ""}`} style={{ marginTop: "40px" }}>1</div>
                <div className="step-label" style={{ width: "140px" }}>Select the date<br />and time</div>
              </div>
              <div className="line"></div>
              <div className="step-container">
                <div className={`step ${activeStep === 2 ? "active" : ""}`}>2</div>
                <div className="step-label">Details</div>
              </div>
              <div className="line"></div>
              <div className="step-container">
                <div className={`step ${activeStep === 3 ? "active" : ""}`}>3</div>
                <div className="step-label">Confirm</div>
              </div>
            </div>

            {/* Calendar below Stepper */}
            <div className="calendar-container">
              <div className="calendar-header">
                <span className="calendar-label" style={{fontFamily:"serif",color:"black"}}>Select Date</span>
                <div className="calendar-month">
                  <FaChevronLeft className="nav-icon" style={{width:"10px", marginRight:"20px"}} onClick={handlePrevMonth} />
                  <span style={{fontFamily:"sans-serif",color:"black",fontWeight:"lighter",fontSize:"22px"}}>{monthNames[currentMonth]} {currentYear}</span>
                  <FaChevronRight className="nav-icon" style={{width:"10px" ,marginLeft:"20px"}} onClick={handleNextMonth} />
                </div>
              </div>
              <div className="calendar-days-labels" >
                {["Sun", "Mon", "Tue", "Wed", "Thurs", "Fri", "Sat"].map(day => (
                  <div key={day} className="day-label" >{day}</div>
                ))}
              </div>
              <div className="calendar-grid">{renderDays()}</div>
              <hr />
              <div className="legend">
                <div className="legend-item available"><span className="dot"></span> Available</div>
                <div className="legend-item limited" style={{fontFamily:"sans-serif",color:"gray"}}><span className="dot"></span> Limited</div>
                <div className="legend-item unavailable"><span className="dot"></span> Unavailable</div>
              </div>
            </div>
          </div>

          {/* Policies on Right */}
          <div className="policies-container">
            <h2 className="policies-title">Restaurant Policies</h2>
            <div className="accordion">
              <details>
                <summary>
                  <span className="summary-left">
                    <img src={CalendarBrown} alt="Calendar Icon" className="custom-icon" />
                    <h3>Reservation Policy</h3>
                  </span>
                  <img src={ArrowBrown} alt="Arrow Icon" className="arrow-icon" />
                </summary>
                <p>Please arrive 10 minutes early to secure your table.</p>
              </details>

              <details>
                <summary>
                  <span className="summary-left">
                    <img src={CrossBrown} alt="Cancel Icon" className="custom-icon" />
                    <h3>Cancellation Policy</h3>
                  </span>
                  <img src={ArrowBrown} alt="Arrow Icon" className="arrow-icon" />
                </summary>
                <p>Cancellations must be made 24 hours in advance.</p>
              </details>

              <details>
                <summary>
                  <span className="summary-left">
                    <img src={ForkBrown} alt="Dining Icon" className="custom-icon" style={{width:"30px",height:"30px"}}/>
                    <h3>Dining Guidelines</h3>
                  </span>
                  <img src={ArrowBrown} alt="Arrow Icon" className="arrow-icon" />
                </summary>
                <p>Max seating time is 2 hours. No outside food allowed.</p>
              </details>

              <details>
                <summary>
                  <span className="summary-left">
                    <img src={GiftBrown} alt="Gift Icon" className="custom-icon" style={{width:"35px",height:"35px"}}/>
                    <h3>Special Occasions</h3>
                  </span>
                  <img src={ArrowBrown} alt="Arrow Icon" className="arrow-icon" />
                </summary>
                <p>We offer free dessert on birthdays!</p>
              </details>
            </div>
            <div className="policy-contact-box" style={{ padding: "15px", backgroundColor: "#fdf5f2", borderRadius: "10px" }}>
              <div style={{ display: "flex", alignItems: "center", gap: "10px", marginBottom: "10px" }}>
                <img
                  src={CrossBrown}
                  alt="Cancel Icon"
                  style={{
                    width: "20px",
                    height: "20px",
                    cursor: "pointer",
                  }}
                />
                <h4 style={{ margin: 0, fontFamily: "serif", fontSize: "20px" }}>
                  Questions about our policies?
                </h4>
              </div>
              <p style={{ fontFamily: "serif", fontSize: "16px", margin: 0 }}>
                Contact us at{" "}
                <a href="tel:+15551234567" style={{ color: "#b45228", textDecoration: "none" }}>
                  +1 (555) 123-4567
                </a>
                <br />
                or{" "}
                <a href="mailto:reservations@savoria.com" style={{ color: "#6c2e1f", textDecoration: "none" }}>
                  reservations@savoria.com
                </a>
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Guest Selection */}
      <div className="party-step-container">
        <div className="party-left">
          <h3>Party Size</h3>
          <div className="party-grid">
            {guestOptions.map((option) => (
              <div
                key={option.count}
                className={`party-card ${selectedGuests === option.count ? "selected" : ""}`}
                onClick={() => handleSelect(option.count)}
              >
                <div className="guest-count">{option.count} Guest</div>
                <div className="guest-label">{option.label}</div>
              </div>
            ))}
          </div>
          <div className="recommended-box">
            <div className="rec-title" style={{fontFamily:"serif"}}>Recommended Table</div>
            <div style={{fontFamily:"serif",fontSize:"19px"}}>
              {selectedGuests
                ? `${guestOptions.find(opt => opt.count === selectedGuests)?.label} for ${selectedGuests} guests`
                : "Please select a party size"}
            </div>
          </div>
        </div>

        <div className="party-right">
          <h4>Need Help?</h4>
          <div style={{ display: "flex", alignItems: "center", gap: "10px", marginBottom: "8px" }}>
            <img
              src={PhoneOutline}
              alt="Phone Icon"
              style={{
                width: "24px",
                height: "24px",
                filter: "invert(18%) sepia(97%) saturate(829%) hue-rotate(3deg) brightness(96%) contrast(97%)",
              }}
            />
            <span style={{ fontFamily: "serif", color: "gray",fontSize:"20px", }}>+1 (555) 123-457</span>
          </div>
          <div style={{ display: "flex", alignItems: "center", gap: "10px", marginBottom: "8px" }}>
            <img
              src={EmailOutline}
              alt="Email Icon"
              style={{
                width: "24px",
                height: "24px",
                filter: "invert(18%) sepia(97%) saturate(829%) hue-rotate(3deg) brightness(96%) contrast(97%)",
              }}
            />
            <span style={{ fontFamily: "serif", color: "gray",fontSize:"20px", }}>reservation@velvetspoon.com</span>
          </div>
          <div style={{ display: "flex", alignItems: "flex-start", gap: "10px" }}>
            <img
              src={ClockOutline}
              alt="Clock Icon"
              style={{
                width: "24px",
                height: "24px",
                marginTop: "4px",
                filter: "invert(18%) sepia(97%) saturate(829%) hue-rotate(3deg) brightness(96%) contrast(97%)",
              }}
            />
            <div>
              <p style={{ fontFamily: "serif",fontSize:"20px", color: "gray", margin: 0 }}>Mon–Thu: 5:00 PM – 10:00 PM</p>
              <p style={{ fontFamily: "serif",fontSize:"20px", color: "gray", margin: 0 }}>Fri–Sat: 5:00 PM – 11:00 PM</p>
              <p style={{ fontFamily: "serif",fontSize:"20px", color: "gray", margin: 0 }}>Sun: 4:00 PM – 9:00 PM</p>
            </div>
          </div>
        </div>

        <div className="party-bottom">
          {availabilityMessage && availabilityStatus === "available" && (
            <div className="box">
              {availabilityMessage}
            </div>
          )}
          <button className="next-btn" onClick={handleContinue}>
            Continue to Details
            <img
              src={ArrowOutline}
              alt="Arrow Icon"
              style={{
                width: "20px",
                height: "20px",
                marginLeft: "10px",
                filter: "invert(18%) sepia(97%) saturate(829%) hue-rotate(3deg) brightness(96%) contrast(97%)",
              }}
            />
          </button>
        </div>
      </div>

      {/* Group Dining Error Popup */}
      {showGroupDiningError && (
        <div className="popup-overlay">
          <div className="popup-box" style={{
            maxWidth: '400px',
            padding: '25px',
            borderRadius: '8px',
            backgroundColor: 'white',
            position: 'relative',
            boxShadow: '0 4px 20px rgba(0,0,0,0.15)',
            textAlign: 'center'
          }}>
            <button 
              style={{
                position: 'absolute',
                top: '10px',
                right: '10px',
                background: 'none',
                border: 'none',
                fontSize: '1.2rem',
                cursor: 'pointer',
                color: '#777'
              }}
              onClick={() => setShowGroupDiningError(false)}
            >
              ×
            </button>
            <h3 style={{color: '#c70e0eff', marginBottom: '15px'}}>Group Dining Requirements</h3>
            <p style={{marginBottom: '20px'}}>
              This offer requires a minimum of 8 guests. 
              You've selected only {selectedGuests} guests.
            </p>
            <div style={{display: 'flex', gap: '10px', justifyContent: 'center'}}>
              <button 
                style={{
                  padding: '10px 20px',
                  backgroundColor: '#bdbdbdff',
                  color: 'black',
                  border: 'none',
                  borderRadius: '7px',
                  cursor: 'pointer'
                }}
                onClick={() => {
                  setSelectedOffer(null);
                  setShowGroupDiningError(false);
                }}
              >
                Remove Offer
              </button>
              <button 
                style={{
                  padding: '10px 20px',
                  backgroundColor: '#8e3a3aff',
                  color: 'white',
                  border: 'none',
                  borderRadius: '7px',
                  cursor: 'pointer'
                }}
                onClick={() => setShowGroupDiningError(false)}
              >
                Change Party Size
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Keep all your existing popups */}
      {showDetailsForm && (
        <div className="popup-overlay">
          <div className="popup-box" >
            <button className="close1-btn" onClick={() => setShowDetailsForm(false)}>×</button>
            <h2 className="form-heading">TABLE RESERVATION</h2>
            {selectedOffer && (
              <div className={`offer-banner ${offerKey}`}>
                <p className="offer-text">
                  🎉 Offer Applied: <p className="offers-title">{selectedOffer.title}</p>
                </p>
                <p className="offer-subtext">{selectedOffer.description}</p>
              </div>
            )}
            <div className="form-group">
              <label className="subheading" style={{fontFamily:"serif",fontSize:"19px",fontWeight:"lighter"}}>Full Name</label>
              <div className="input-box">
                <FaUser className="icon" />
                <input 
                  type="text" 
                  id="name"  
                  placeholder="Enter name" 
                  style={{fontFamily:"serif",fontSize:"15px",fontWeight:"lighter",border:"none"}} 
                  value={name} 
                  onChange={(e) => setName(e.target.value)} 
                />
              </div>
            </div>
            <div className="form-group">
              <label htmlFor="phone" className="subheading" style={{fontFamily:"serif",fontSize:"19px",fontWeight:"lighter"}}>Phone Number</label>
              <div className="input-box">
                <FaPhoneAlt className="icon" />
                <input 
                  type="tel" 
                  id="phone" 
                  placeholder="Enter phone number" 
                  style={{fontFamily:"serif",fontSize:"15px",fontWeight:"lighter"}} 
                  value={phone} 
                  onChange={(e) => setPhone(e.target.value)} 
                />
              </div>
            </div>
            <div className="form-group">
              <label htmlFor="email" className="subheading" style={{fontFamily:"serif",fontSize:"19px",fontWeight:"lighter"}}>Email ID</label>
              <div className="input-box">
                <FaEnvelope className="icon" />
                <input 
                  type="email" 
                  id="email" 
                  placeholder="Enter email" 
                  style={{fontFamily:"serif",fontSize:"15px",fontWeight:"lighter"}} 
                  value={email} 
                  onChange={(e) => setEmail(e.target.value)} 
                />
              </div>
            </div>
            <div className="form-group">
              <label htmlFor="time" className="subheading" style={{fontFamily:"serif",fontSize:"19px",fontWeight:"lighter"}}>Select Time</label>
              <div className="input-box">
                <FaClock className="icon" />
                <select 
                  id="time" 
                  value={time} 
                  onChange={(e) => setTime(e.target.value)} 
                  className="time-select"
                >
                  <option value="" style={{fontFamily:"serif",fontSize:"15px",fontWeight:"lighter"}}>Select a time</option>
                  {["5:00 PM", "5:30 PM", "6:00 PM", "6:30 PM", "7:00 PM", "7:30 PM", "8:00 PM", "8:30 PM", "9:00 PM"].map((t) => (
                    <option key={t} value={t}>{t}</option>
                  ))}
                </select>
              </div>
            </div>
            <button 
              className="submit-btn" 
              onClick={handleSubmit} 
              style={{fontFamily:"serif",fontSize:"19px",fontWeight:"lighter"}}
            >
              Submit Reservation
            </button>
          </div>
        </div>
      )}

      {successMsg && (
        <div className="popup-overlay">
          <div className="popup-box1">
            <button className="close1-btn" onClick={() => setSuccessMsg("")}>×</button>
            <div className="success-icon"></div>
            <h2 className="success-msg">Reservation Confirmed!</h2>
            <p className="message">{successMsg}</p>
          </div>
        </div>
      )}

      {showAvailabilityPopup && (
        <div className="popup-overlay">
          <div className="availability-popup">
            <div className="popup-header">
              <span className="close-btn" onClick={() => setShowAvailabilityPopup(false)}>×</span>
            </div>
            <p className="popup-message">{availabilityMessage}</p>
            <button className="popup-ok-btn" onClick={() => setShowAvailabilityPopup(false)}>OK</button>
          </div>
        </div>
      )}

      <ToastContainer />
    </div>
  );
};

export default ReservationStep1;