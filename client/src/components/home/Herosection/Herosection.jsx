  import "./HeroSection.css";
  import { useState, useEffect } from "react";
  import logoImg from "../../../assets/Velvet Spoon.png";
  import calendarIcon from "../../../assets/calendar-days.png";
  import utensilsIcon from "../../../assets/utensils-crossed.png";
  import { useNavigate } from "react-router-dom";
  import bg1 from "../../../assets/restaurant-bg.jpg";
  import bg2 from "../../../assets/restaurant-bg2.jpg";
  import bg3 from "../../../assets/restaurant-bg3.jpg";

  const bgImages = [bg1, bg2, bg3];

  function HeroSection() {
    const [currentIndex, setCurrentIndex] = useState(0);
    const navigate = useNavigate();

    useEffect(() => {
      const interval = setInterval(() => {
        setCurrentIndex((prev) => (prev + 1) % bgImages.length);
      }, 3000);
      return () => clearInterval(interval);
    }, []);

    return (
      <div className="hero-page-wrapper">
        <div
          className="slider-wrapper"
          style={{ transform: `translateX(-${currentIndex * 100}vw)` }}
        >
          {bgImages.map((image, index) => (
            <div
              key={index}
              className="slide"
              style={{ backgroundImage: `url(${image})` }}
            ></div>
          ))}
        </div>

        <div className="hero-container">
          <div className="hero-overlay">
            <h1 className="hero-title">Welcome to</h1>
            <img src={logoImg} alt="Velvet Spoon" className="hero-logo" />
            <p className="hero-description">
              Experience culinary excellence in an atmosphere of warmth and sophistication. Where every meal becomes a cherished memory.
            </p>
            <div className="hero-buttons">
              <button className="hero-btn" onClick={() => navigate("/reservation")}>
                <img src={calendarIcon} alt="Calendar" className="hero-btn-icon" />
                Make Reservation
              </button>
              <button className="hero-btn" onClick={()=>navigate("/menu")}>
                <img src={utensilsIcon} alt="Menu" className="hero-btn-icon" />
                View Menu
              </button>
            </div>
            <br />
            <div className="hero-dots">
              {bgImages.map((_, index) => (
                <span
                  key={index}
                  className={`dot ${index === currentIndex ? "active" : ""}`}
                ></span>
              ))}
            </div>
          </div>
        </div>
      </div>
    );
  }

  export default HeroSection;
