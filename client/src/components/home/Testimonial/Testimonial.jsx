  import React, { useState, useEffect } from "react";
  import "./Testimonial.css";
  import userImg from "../../../assets/user-avatar.jpg";
  import userImg2 from "../../../assets/user-avatar2.jpg";
  import userImg3 from "../../../assets/user-avatar3.jpg";
  import { FaCheckCircle } from "react-icons/fa";

  const testimonialData = [
    {
      quote:
        "What an incredible experience! From the moment we walked in, we felt welcomed and valued. The ambiance is sophisticated yet comfortable, perfect for both business dinners and romantic evenings. The salmon was fresh and perfectly seasoned, and our server was knowledgeable about every dish. Highly recommend making a reservation!",
      user: "David Thompson",
      location: "San Francisco, CA",
      time: "2 weeks ago",
      image: userImg2,
    },
    {
      quote:
      "Velvet Spoon provided an unforgettable evening. From the moment we stepped in, we were welcomed with genuine warmth. The interior is elegant yet cozy, and every dish was an explosion of flavor. The lamb chops were tender, and the tiramisu was the best I’ve ever had. The service was attentive but never intrusive. This place has become our go-to for every celebration and weekend treat.",

      user: "Emily Garcia",
      location: "Chicago, IL",
      time: "1 week ago",
      image: userImg,
    },
    {
      quote:
      "Our dinner at Velvet Spoon was extraordinary. We felt pampered from the very beginning — greeted by name, seated promptly, and served with impeccable timing. The presentation of each dish was a work of art, and the flavors were out of this world. The staff even remembered it was our anniversary and surprised us with a handwritten card. It's the little things that make a big difference." ,  
      user:"Henry",
      location: "New York, NY",
      time: "3 days ago",
      image: userImg3,
    },
  ];

  const Testimonial = () => {
    const [index, setIndex] = useState(0);

    useEffect(() => {
      const timer = setInterval(() => {
        setIndex((prev) => (prev + 1) % testimonialData.length);
      }, 3000);
      return () => clearInterval(timer);
    }, []);

    return (
      <section className="testimonial-section">
        <h2 className="testimonial-title">What Our Guest Say</h2>
        <p className="testimonial-subtitle">
          Don't just take our word for it. Here's what our valued customers have to say
          about their dining experience at Velvet Spoon.
        </p>

        <div className="testimonial-slider-wrapper">
          <div
            className="testimonial-slider"
            style={{ width: `${testimonialData.length * 100}%`, transform: `translateX(-${index * (100 / testimonialData.length)}%)` }}
          >
            {testimonialData.map((item, i) => (
              <div className="testimonial-card" key={i} style={{ width: `${100 / testimonialData.length}%`, flexShrink: 0 }}>
                <span className="quote-left">“</span>
                <div className="stars">★★★★★</div>
                <p className="testimonial-text">"{item.quote}"</p>
                <div className="testimonial-user">
                  <img src={item.image} alt="User" className="user-avatar" />
                  <div className="user-info">
                    <div className="user-name">
                      <strong className="users"
                      style={{color:"black",fontSize:"19px"}}>{item.user}</strong>
                      <FaCheckCircle className="verified-icon" />
                    </div>
                    <span>{item.location} • {item.time}</span>
                  </div>
                </div>
                <span className="quote-right">”</span>
              </div>
            ))}
          </div>
        </div>

        <div className="pagination-dots">
          {testimonialData.map((_, i) => (
            <span key={i} className={`dot ${index === i ? "active" : ""}`} />
          ))}
        </div>

        <div className="testimonial-stats">
          <div className="stat1">
            <h3>4.8</h3>
            <div className="stars-row">★★★★★</div>
            <p>Average Rating</p>
          </div>
          <div className="stat">
            <div className="stars-row empty-row"></div>
            <h3>2500+</h3>
            <p>Happy Customers</p>
          </div>
          <div className="stat">
            <div className="stars-row empty-row"></div>
            <h3>98%</h3>
            <p>Satisfaction Rate</p>
          </div>
          <div className="stat">
            <div className="stars-row empty-row"></div>
            <h3>5</h3>
            <p>Years of Experience</p>
          </div>
        </div>
      </section>
    );
  };

  export default Testimonial;
