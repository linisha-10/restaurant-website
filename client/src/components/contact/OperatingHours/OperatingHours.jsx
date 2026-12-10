  import React, { useState } from "react";
  import "./OperatingHours.css";
  import { toast, ToastContainer } from "react-toastify";
  import "react-toastify/dist/ReactToastify.css";

  import PhoneOutline from "../../../assets/telephone.png";
  import { Navigate, useNavigate } from "react-router-dom";
  import instagramIcon from "../../../assets/icons/instagram.png";
  import facebookIcon from "../../../assets/icons/facebook.png";
  import xIcon from "../../../assets/icons/twitter.png"; 
  import followIcon from "../../../assets/icons/follow.png";
  import CalendarBrown from "../../../assets/brown-calendar.png"; 
  import ForkBrown from "../../../assets/fork.png"; 
  import InstaImg from "../../../assets/instagram.png"; 
  import ChatImg from "../../../assets/chat.png";
  import HeartImg from "../../../assets/heart.png"; 
  import External from "../../../assets/external-link.png"; 
  import lavaCake from "../../../assets/lava-cake.jpg";
  import pasta from "../../../assets/pasta.jpg"; 
  import steak from "../../../assets/steak.png";
  import bruschetta from "../../../assets/bruschetta.jpg";
  import pizza from "../../../assets/pizza.jpg";
  import brownie from "../../../assets/brownie.jpg";

  import {
    FaRegClock,
    FaPhoneAlt,
    FaCalendarAlt,
    FaUserFriends,
    FaPaperPlane,
  } from "react-icons/fa";

  const hours = [
    { day: "Monday", time: "8:00 AM - 10:00 PM" },
    { day: "Tuesday", time: "8:00 AM - 10:00 PM", today: true },
    { day: "Wednesday", time: "8:00 AM - 10:00 PM" },
    { day: "Thursday", time: "8:00 AM - 10:00 PM" },
    { day: "Friday", time: "8:00 AM - 10:00 PM" },
    { day: "Saturday", time: "10:00 AM - 10:00 PM" },
    { day: "Sunday", time: "10:00 AM - 10:00 PM" },
  ];

  const posts =[
    {
      image: lavaCake,
      caption: "Rich, gooey, and irresistible! 🍫🔥 Indulge in our signature molten lava cake topped with warm chocolate ganache.",
      likes: 224,
      comments: 18,
    },
    {
      image: pasta,
      caption: "Twirl into comfort 🍝💛 Our creamy Alfredo pasta is made with love and rich parmesan sauce.",
      likes: 224,
      comments: 18,
    },
    {
      image: steak,
      caption: "Juicy perfection on a plate! 🥩🔥 Our grilled steak is seared to lock in flavor and tenderness.",
      likes: 224,
      comments: 18,
    },
    {
      image: bruschetta,
      caption: "A crispy Italian classic! 🍅🥖 Enjoy our bruschetta with fresh tomato, basil, and a drizzle of olive oil.",
      likes: 224,
      comments: 18,
    },
    {
      image: brownie,
      caption: "Choco-lovers, rejoice! 🍫🤎 Our fudgy brownies are baked to perfection with a crackly top and rich center.",
      likes: 224,
      comments: 18,
    },
    {
      image: pizza,
      caption: "Hot from the oven! 🍕🔥 Our wood-fired pizza is topped with truffle oil, fresh arugula, and melted cheese heaven.",
      likes: 224,
      comments: 18,
    }
  ];



  const OperatingHours = () => {
    const [fullname, setFullName] = useState("");
    const [email, setEmail] = useState("");
    const [subject, setSubject] = useState("");
    const [message, setMessage] = useState("");
    const maxLength = 500;  
    const navigate =useNavigate();
    const handleSubmit = async (e) => {
      e.preventDefault();
    
      try {
        const res = await fetch("http://localhost:5000/api/send-email", {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({ fullname, email, subject, message }),
        });
    
        const data = await res.json();
    
        if (res.ok) {
          toast.success(" Email sent successfully!",{
            position: "top-center",
            style: {
              backgroundColor: "#white",
              color: "black",
              fontFamily: "serif",
            },
          });        setFullName("");
          setEmail("");
          setSubject("");
          setMessage("");
        } else {
          toast.error(" Failed to send message. Try again.",
            {
              position: "top-center",
              style: {
                backgroundColor: "white",
                color: "black",
              },
          
        } );    
          }
      } catch (error) {
        console.error("Error:", error);
        toast.error(" Something went wrong!");    }
    };
    

    return (
      <div style={{ backgroundColor: "#fefcf9", padding: "30px 0" }}>
        {/* Operating Hours Section */}
        <div className="operating-hours-wrapper">
          <div className="operating-hours">
            <h2>Operating Hours</h2>
            <p className="closed-msg">Closed for Today</p>

            <ul className="hours-list">
              {hours.map(({ day, time, today }, idx) => (
                <li key={idx} className={`hour-row ${today ? "today" : ""}`}>
                  <div className="day-label">
                    <FaRegClock  className="clock-icon" style={{filter: "invert(24%) sepia(70%) saturate(746%) hue-rotate(8deg) brightness(97%) contrast(91%)"}}  />
                    <span style={{fontFamily:"serif",color:"",fontWeight:"lighter",fontSize:"21px"}}>{day}</span>
                    {today && <span className="today-badge">Today</span>}
                  </div>
                  <div className="time">{time}</div>
                </li>
              ))}
            </ul>
          </div>

          <div className="important-notes">
            <h3>Important Notes</h3>

            <div className="note-card">
              <FaCalendarAlt className="note-icon" />
              <div>
                <p style={{fontFamily:"serif",fontSize:"19px",color:"black",marginTop:"20px"}}>Holiday Hours</p>
                <p>
                  Special holiday hours may apply during major holidays. Please
                  call ahead to confirm.
                </p>
              </div>
            </div>

            <div className="note-card">
              <FaUserFriends className="note-icon" />
              <div>
                <p style={{fontFamily:"serif",fontSize:"19px",color:"black",marginTop:"20px"}}>Private Events</p>
                <p>
                  Restaurant may close early for private events. Check our social
                  media for updates.
                </p>
              </div>
            </div>

            <div className="bottom-call-box">
              <p style={{fontSize:"11px"}}>Planning a visit? Call ahead to confirm our hours</p>
              <div className="phone">
              <img src={PhoneOutline} alt="Location Icon" className="location-icon" style={{width:"15px",height:"15px",filter: "invert(24%) sepia(70%) saturate(746%) hue-rotate(8deg) brightness(97%) contrast(91%)",marginRight:"8px",marginTop:"3px" }}/>
              +1 (555) 123-4567
              </div>
            </div>
          </div>
        </div>

        <div className="message-form-section">
          <h2>Send Us a Message</h2>
          <p>
            Have questions about our menu, want to make a special request, or
            planning an event? <br />
            We'd love to hear from you.
          </p>

          <form className="message-form" onSubmit={handleSubmit}>
          <div className="form-row">
              <div className="form-group">
                <label style={{fontWeight:"lighter",color:"black",fontSize:"17px",fontFamily:"serif"}}>Full Name *</label>
                <input
                  type="text"
                  placeholder="Enter your full name"
                  value={fullname}
                  onChange={(e) => setFullName(e.target.value)}                required
                />
              </div>
              <div className="form-group">
                <label style={{fontWeight:"lighter",color:"black",fontSize:"17px",fontFamily:"serif"}}>Email Address *</label>
                <input
                  type="email"
                  placeholder="Enter your email address"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                />
              </div>
            </div>

            <div className="form-group">
              <label style={{fontWeight:"lighter",color:"black",fontSize:"17px" ,fontFamily:"serif"}}>Subject *</label>
              <select
              value={subject}
              onChange={(e) => setSubject(e.target.value)}  
              required>
                <option value="" >Select a subject</option>
                <option value="reservation">Table Reservation</option>
                <option value="event">Event Inquiry</option>
                <option value="feedback">Feedback</option>
                <option value="other">Other</option>
              </select>
            </div>

            <div className="form-group">
              <label style={{fontWeight:"lighter",color:"black",fontSize:"17px",fontFamily:"serif"}}>Message *</label>
              <textarea
                maxLength={maxLength}
                placeholder="Tell us we can help you..."
                value={message}
                onChange={(e) => setMessage(e.target.value)}
              ></textarea>
              <div className="char-count">
                {maxLength - message.length} character remaining
              </div>
            </div>

          <div className="submit-btn-wrapper">
    <button type="submit" className="submit1-btn">
      <FaPaperPlane /> Send Message
    </button>
  </div>
  <hr />
  <p className="bottom-note" style={{fontSize:"12px",color:"black",fontFamily:"serif"}}>
              For urgent matters, please call us directly at{" "}
              <a href="tel:+15551234567">+1 (555) 123-4567</a> or email{" "}
              <a href="mailto:info@savoria.com">info@savoria.com</a>
            </p>
          </form>
        </div>
        <section className="follow-section">
        <h2>Follow Our Journey</h2>
        <p>
          Stay connected with us on social media for the latest updates,
          behind-the-scenes content, and special offers.
        </p>

        <div className="social-cards">
          <div className="social-card">
            <img src={instagramIcon} alt="Instagram" className="social-img" />
            <h3>Instagram</h3>
            <p>@velvet_spoon_restaurant</p>
            <span className="followers">12.5K followers</span>
<a
  href="https://www.instagram.com"
  target="_blank"
  rel="noopener noreferrer"
  className="follow-btn-link"
>
  <button className="follow-btn">
    <img src={followIcon} alt="Follow" className="follow-img" /> Follow
  </button>
</a>
          </div>

          <div className="social-card">
            <img src={facebookIcon} alt="Facebook" className="social-img" />
            <h3>Facebook</h3>
            <p>Velvet Spoon</p>
            <span className="followers">8.2K followers</span>
 <a
      href="https://www.facebook.com"
      target="_blank"
      rel="noopener noreferrer"
      className="follow-btn-link"
    >
      <button className="follow-btn">
        <img src={followIcon} alt="Follow" className="follow-img" /> Follow
      </button>
    </a>          </div>

          <div className="social-card">
            <img src={xIcon} alt="X" className="social-img" />
            <h3>X</h3>
            <p>@velvet_spoon</p>
            <span className="followers">5.8K followers</span>
<a
      href="https://twitter.com"
      target="_blank"
      rel="noopener noreferrer"
      className="follow-btn-link"
    >
      <button className="follow-btn">
        <img src={followIcon} alt="Follow" className="follow-img" /> Follow
      </button>
    </a>          </div>
        </div>
      </section>
      <div className="instagram-section">
        <div className="instagram-cards">
          {posts.map((post, index) => (
            <div className="insta-card" key={index}>
              <div className="insta-header">
                <img src={InstaImg} alt="Instagram" className="insta-logo" />
              </div>
              <img src={post.image} alt="Food" className="insta-img" />
              <div className="insta-content">
                <p>{post.caption}</p>
                <div className="insta-actions">
                  <span style={{fontSize:"12px"}}><img src={HeartImg} alt="Dining Icon" className="custom-icon" style={{width:"20px",height:"22px",filter: "invert(14%) sepia(100%) saturate(7493%) hue-rotate(1deg) brightness(100%) contrast(109%)"}}/> {post.likes}</span>
                  <span
    style={{
      fontSize: "12px",
      display: "flex",
      alignItems: "center",
      gap: "5px"  
    }}
  >
    <img  
      src={ChatImg}
      alt="Comment Icon"
      className="custom-icon"
      style={{
        width: "23px",
        height: "23px",
        filter: "brightness(0) saturate(100%)",
      }}
    />
    {post.comments}
  </span>
<a
  href="https://www.instagram.com"
  target="_blank"
  rel="noopener noreferrer"
>
  <span>
    <img
      src={External}
      alt="Dining Icon"
      className="custom-icon"
      style={{
        width: "20px",
        height: "20px",
        filter: "brightness(0) saturate(100%)",
      }}
    />
  </span>
</a>
</div>
    </div>
        </div>
          ))}
        </div>

        <div className="cta-section">
          <h2>Ready to Dine With Us?</h2>
          <p style={{fontWeight:"lighter" ,fontFamily:"serif"}}>
            Reserve your table now and experience the finest culinary journey in the city.
          </p>
          <div className="cta-buttons">
            <button className="btn-light" style={{color:"black"}} onClick={()=>navigate("/reservation")} ><img src={CalendarBrown} alt="Dining Icon" className="custom-icon" style={{width:"30px",height:"30px",filter: "brightness(0) saturate(100%)"}}/> Make Reservation </button>
            <button className="btn-dark" style={{backgroundColor:"#b9784d",marginBottom:"30px"}} onClick={()=>navigate("/menu")}>      
              
            <img src={ForkBrown} alt="Dining Icon" className="custom-icon" style={{width:"30px",height:"30px",filter: "brightness(0) saturate(100%) invert(1)"}}/>
            View Menu </button>
          </div>
        </div>
      </div>
      <ToastContainer position="top-center" autoClose={3000} style={{width:"300px",height:"60px",fontFamily:"sans-serif",fontSize:"20px"}} />

      </div>
    );
  };

  export default OperatingHours;

  
