import React, { useState, useEffect } from "react";
import { FaLock, FaUser, FaEnvelope, FaEye, FaEyeSlash } from "react-icons/fa";
import { useNavigate, Link } from "react-router-dom";
import "./AdminLogin.css"; 
import bgImage from "../../assets/restaurant-bg20.jpg";
import logo from "../../assets/logo.png";
import "./AdminSignup.css";
import { toast } from "react-toastify";

const AdminSignup = () => {
  const [visible, setVisible] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const navigate = useNavigate();

  useEffect(() => {
    setVisible(true);
  }, []);

  const handleSignup = async (e) => {
    e.preventDefault();

    const res = await fetch("http://localhost:5000/api/admin/signup", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ name, email, password }),
    });

    const data = await res.json();

    if (res.ok) {
      toast.success("Signup successful! Please log in.");
      navigate("/admin/login");
    } else {
      toast.error(data.message || "Signup failed");
    }
  };

  return (
    <div
      className="admin-login"
      style={{
        backgroundImage: `url(${bgImage})`,
        backgroundSize: "cover",
        backgroundPosition: "center",
      }}
    >
      <div className={`admin-login-overlay ${visible ? "fade-in" : ""}`}>
        <div className="admin-login-logo">
          <img src={logo} alt="Velvet Spoon" />
        </div>

        <form onSubmit={handleSignup} className="admin-login-form">
          <h2>Sign Up</h2>

          <div className="input-wrapper">
            <label htmlFor="name">Name</label>
            <FaUser className="input-icon" />
            <input
              id="name"
              type="text"
              placeholder="Enter name"
              value={name}
              onChange={(e) => setName(e.target.value)}
              required
            />
          </div>

          <div className="input-wrapper">
            <label htmlFor="email">Email</label>
            <FaEnvelope className="input-icon" />
            <input
              id="email"
              type="email"
              placeholder="Enter email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
          </div>

          <div className="input-wrapper">
            <label htmlFor="password">Password</label>
            <FaLock className="input-icon" />
            <input
              id="password"
              type={showPassword ? "text" : "password"}
              placeholder="Enter password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />
            <span
              className="toggle-password"
              onClick={() => setShowPassword(!showPassword)}
            >
              {showPassword ? <FaEyeSlash /> : <FaEye />}
            </span>
          </div>

          <button type="submit">Sign Up</button>

          <p className="redirect-text">
            Already have an account?{" "}
            <Link to="/admin/login">Login</Link>
          </p>
        </form>
      </div>
    </div>
  );
};

export default AdminSignup;
