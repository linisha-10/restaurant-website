  import React, { useState, useEffect } from "react";
  import { FaLock, FaUser, FaEye, FaEyeSlash } from "react-icons/fa";
  import { useNavigate, Link } from "react-router-dom";
  import "./AdminLogin.css";
  import bgImage from "../../assets/restaurant-bg20.jpg";
  import logo from "../../assets/logo.png";
  import { toast } from "react-toastify";
  import axios from "axios";
import { ToastContainer } from "react-toastify";

  const AdminLogin = () => {
    const [showResetModal, setShowResetModal] = useState(false);
const [resetEmail, setResetEmail] = useState("");  
const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [showNewPassword, setShowNewPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

const [email, setEmail] = useState(""); // instead of username
    const [password, setPassword] = useState("");
    const [visible, setVisible] = useState(false);
    const [showPassword, setShowPassword] = useState(false);
    const navigate = useNavigate();

    useEffect(() => {
      setVisible(true);
    }, []);

    const handleLogin = async (e) => {
      e.preventDefault();
      const res = await fetch("http://localhost:5000/api/admin/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password }),
      });

      const data = await res.json();

      if (res.ok) {
        localStorage.setItem("adminToken", data.token);
      navigate("/admin/dashboard");
      } else {
        toast.error(data.message || "Login failed");
      }
    };

    const handlePasswordReset = async () => {
    if (!resetEmail || !newPassword || newPassword !== confirmPassword) {
      toast.error("Please fill all fields correctly.");
      return;
    }

    try {
      const response = await axios.post("http://localhost:5000/api/reset-password", {
       email: resetEmail,
        newPassword,
      });

      toast.success(response.data.message || "Password reset successfully!");
      setShowResetModal(false);
      setResetUsername("");
      setNewPassword("");
      setConfirmPassword("");
    } catch (error) {
      console.error("Password reset error:", error);
      toast.error(error?.response?.data?.message || "Failed to reset password");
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

  {!showResetModal && (
        <form onSubmit={handleLogin} className="admin-login-form">
          <h2>Login</h2>

          <div className="input-wrapper">
            <label htmlFor="email">Email</label>
            <FaUser className="input-icon" />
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

          <div style={{ textAlign: "right", marginBottom: "10px" }}>
            <span
              style={{ color: "#b30000", cursor: "pointer", fontSize: "16px" }}
              onClick={() => setShowResetModal(true)}
            >
              Forgot Password?
            </span>
          </div>

          <button type="submit">Login</button>

          <p className="redirect-text">
            Don’t have an account? <Link to="/admin/signup">Sign Up</Link>
          </p>
        </form>
      )}
    </div>

    {/* RESET MODAL */}
  {showResetModal && (
    <div className="reset-password-modal">
      <div className="reset-password-box">
        <div className="admin-login-logo">
          <img src={logo} alt="Velvet Spoon" style={{width:"290px",height:"90px"}} />
        </div>

        <form onSubmit={handlePasswordReset} className="admin-login-form">
          <h2 style={{ fontSize: "32px"}}>Reset Password</h2>

          {/* Username Field */}
          <div className="input-wrapper">
            <label htmlFor="reset-email">Email</label>
            <FaUser className="input-icon" />
            <input
              id="reset-email"
              type="email"
              placeholder="Enter email"
              value={resetEmail}
              onChange={(e) => setResetEmail(e.target.value)}
              required
            />
          </div>

          <div className="input-wrapper">
            <label htmlFor="new-password">New Password</label>
            <FaLock className="input-icon" />
            <input
              id="new-password"
              type={showNewPassword ? "text" : "password"}
              placeholder="Enter new password"
              value={newPassword}
              onChange={(e) => setNewPassword(e.target.value)}
              required
            />
            <span
              className="toggle-password"
              onClick={() => setShowNewPassword(!showNewPassword)}
            >
              {showNewPassword ? <FaEyeSlash /> : <FaEye />}
            </span>
            
          </div>

          <div className="input-wrapper">
            <label htmlFor="confirm-password">Confirm Password</label>
            <FaLock className="input-icon" />
            <input
              id="confirm-password"
              type={showConfirmPassword ? "text" : "password"}
              placeholder="Confirm password"
              value={confirmPassword}
              onChange={(e) => setConfirmPassword(e.target.value)}
              required
            />
            <span
              className="toggle-password"
              onClick={() => setShowConfirmPassword(!showConfirmPassword)}
            >
              {showConfirmPassword ? <FaEyeSlash /> : <FaEye />}
            </span>
          </div>

          <div className="reset-actions">
            <button type="submit" className="reset1-btn" style={{height:"43px",fontSize:"17px"}}>
              Reset </button>
            <button style={{height:"43px",fontSize:"17px" ,backgroundColor:"#ccc", color:"black"}}
              type="button"
              className="cancel2-btn" 
              onClick={() => setShowResetModal(false)}
            >
              Cancel
            </button>
          </div>
        </form>
      </div>
    </div>
  )}
  
  </div>
    );
  };

  export default AdminLogin;
