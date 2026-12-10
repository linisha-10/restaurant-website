      import React, { useState,useEffect } from "react";
      import { FaUser, FaEnvelope, FaImage, FaTrash, FaLock } from "react-icons/fa";
      import { FiUser,FiEdit3, FiLock } from "react-icons/fi";
      import axios from 'axios';
      import "./Settings.css";
      import { FaEye, FaEyeSlash } from "react-icons/fa";
      import logo from "../assets/logo.png";
      import { AiOutlineShop } from "react-icons/ai";
      import { toast } from "react-toastify";

      const Settings = () => {
        const [showLogoutModal, setShowLogoutModal] = useState(false);

        const [showNewPassword, setShowNewPassword] = useState(false);
      const [showConfirmPassword, setShowConfirmPassword] = useState(false);
      const [editRestaurant, setEditRestaurant] = useState(false);
      const [personalModalOpen, setPersonalModalOpen] = useState(false);
      const [restaurantModalOpen, setRestaurantModalOpen] = useState(false);
        const [profileImage, setProfileImage] = useState(null);
      const [modalOpen, setModalOpen] = useState(false);
  const [resetEmail, setResetEmail] = useState("");
      const [newPassword, setNewPassword] = useState("");
      const [confirmPassword, setConfirmPassword] = useState("");
      const [restaurantName, setRestaurantName] = useState("Velvet Spoon");
      const [restaurantEmail, setRestaurantEmail] = useState("velvetspoon@gmail.com");
      const [restaurantPhone, setRestaurantPhone] = useState("+91 9876543210");
      const [restaurantHours, setRestaurantHours] = useState("9 AM - 10 PM");
      const [restaurantLocation, setRestaurantLocation] = useState("Chennai, Tamil Nadu");
      const [editPersonal, setEditPersonal] = useState(false);
      const [personalDetails, setPersonalDetails] = useState({
        
        fullName: "John Doe",
        email: "johndoe@example.com",
        phone: "9876543210",
        dob: "2000-01-01",
      });

      const handleImageChange = (e) => {
        const file = e.target.files[0];
        if (file) {
          const reader = new FileReader();
          reader.onloadend = () => {
            setProfileImage(reader.result);
            localStorage.setItem("profileImage", reader.result); 
            window.dispatchEvent(new Event("profileImageUpdated"));
          };
          reader.readAsDataURL(file); 
        }
      };

    const handleRemoveImage = () => {
      localStorage.removeItem("profileImage"); 
      window.dispatchEvent(new Event("profileImageUpdated")); 
    };

      const handleSavePersonalDetails = () => {
        localStorage.setItem("personalDetails", JSON.stringify(personalDetails));
        setEditPersonal(false);
      };
        useEffect(() => {
          setRestaurantName(localStorage.getItem("restaurantName") || "Velvet Spoon");
          setRestaurantEmail(localStorage.getItem("restaurantEmail") || "velvetspoon@gmail.com");
          setRestaurantPhone(localStorage.getItem("restaurantPhone") || "+91 9876543210");
          setRestaurantHours(localStorage.getItem("restaurantHours") || "9 AM - 10 PM");
          setRestaurantLocation(localStorage.getItem("restaurantLocation") || "Chennai, Tamil Nadu");
        }, []);
      useEffect(() => {
        const savedImage = localStorage.getItem("profileImage");
        const savedDetails = localStorage.getItem("personalDetails");

        if (savedImage) setProfileImage(savedImage);
        if (savedDetails) setPersonalDetails(JSON.parse(savedDetails));
      }, []);

      useEffect(() => {
      const handleProfileImageUpdate = () => {
        const updatedImage = localStorage.getItem("profileImage");
        setProfileImage(updatedImage);
      };

      window.addEventListener("profileImageUpdated", handleProfileImageUpdate);
      return () => {
        window.removeEventListener("profileImageUpdated", handleProfileImageUpdate);
      };
    }, []);

      const handlePasswordReset = async () => {
        if (!resetEmail || !newPassword || newPassword !== confirmPassword) {
        toast.error("Please fill all fields correctly.");    return;
        }

  try {
        const response = await axios.post("http://localhost:5000/api/reset-password", {
        email: resetEmail,
          newPassword,
        });


        toast.success(response.data.message || "Password reset successfully!");    setModalOpen(false);
          setNewPassword("");
          setConfirmPassword("");
        } catch (error) {
          console.error("Password reset error:", error);
      toast.error(error?.response?.data?.message || "Failed to reset password");  }
      };
      
      const handleSaveRestaurant = () => {
        localStorage.setItem("restaurantName", restaurantName);
        localStorage.setItem("restaurantEmail", restaurantEmail);
        localStorage.setItem("restaurantPhone", restaurantPhone);
        localStorage.setItem("restaurantHours", restaurantHours);
        localStorage.setItem("restaurantLocation", restaurantLocation);
        setEditRestaurant(false);
      };
          const handleLogout = () => {
            localStorage.removeItem("adminToken");
            window.location.href = "/admin/login";
          };


        return (
          <div className="admin-settings-container full-screen">

            {/* Profile Section */}
            <div className="admin-settings-section">
      <h2><FiUser style={{ marginRight: "10px" }} />My Profile</h2>
              <div className="admin-settings-profile">
                <div className="admin-settings-image-block">
      {profileImage ? (
        <img
          src={profileImage}
          alt="Profile"
          className="admin-settings-profile-image"
        />
      ) : (
        <div className="admin-settings-avatar-placeholder">
          <FaUser size={50} color="#999" />
        </div>
      )}
          <div className="admin-settings-image-buttons">
                <label className="admin-settings-upload-btn">
                      Upload
                      <input type="file" accept="image/*" onChange={handleImageChange} hidden />
                    </label>
    <button onClick={handleRemoveImage}className="admin-settings-delete-btn">
      Delete
    </button>
          </div>
            </div>

            <div className="admin-settings-fields">
      <div className="admin-settings-field-group">
  <label>Email</label>
  <input
    type="email"
    placeholder="Enter your email"
    value={setResetEmail}
    onChange={(e) => setResetEmail(e.target.value)}
  />
      </div>

      <button
        className="admin-settings-save-btn"
        onClick={() => setModalOpen(true)}
      >
        Change Password
      </button>
  </div>
    </div>
          </div>

      {/* Personal Details */}
      <div className="admin-settings-section">
        <h2>
          <FiUser style={{ marginRight: "10px" }} />
          Personal Details
  <button className="edit-btn" onClick={() => setPersonalModalOpen(true)}>
    <FiEdit3 />
  </button>
        </h2>
          <div className="details-view">
            <p><strong  style={{color:"black"}}>Full Name:</strong> {personalDetails.fullName}</p>
            <p><strong  style={{color:"black"}}>Email:</strong> {personalDetails.email}</p>
            <p><strong  style={{color:"black"}}>Phone:</strong> {personalDetails.phone}</p>
            <p><strong  style={{color:"black"}}>Date of Birth:</strong> {personalDetails.dob}</p>
          </div>
        </div>

    {/* Restaurant Details */}
      <div className="restaurant-section">
    <div className="restaurant-header">
      <h2><AiOutlineShop style={{ marginRight: "8px" }} />Restaurant Details</h2>
      <button onClick={() => setRestaurantModalOpen(true)} className="restaurant-edit-button">
        <FiEdit3 />
      </button>
    </div>

    <div className="restaurant-details">
      <p><strong style={{color:"black"}}>Name:</strong> {restaurantName}</p>
      <p><strong style={{color:"black"}}>Email ID:</strong> {restaurantEmail}</p>
      <p><strong style={{color:"black"}}>Phone Number:</strong> {restaurantPhone}</p>
      <p><strong style={{color:"black"}}>Opening Hours:</strong> {restaurantHours}</p>
      <p><strong style={{color:"black"}}>Location:</strong> {restaurantLocation}</p>
    </div>
  </div>
  <button
    className="admin-settings-logout-btn"
    onClick={() => setShowLogoutModal(true)}
  >
    Logout from all devices
  </button>
  {showLogoutModal && (
    <div className="logout-modal-overlay">
      <div className="logout-modal-content">
        <h3>Are you sure you want to logout?</h3>
        <div className="logout-modal-buttons">
          <button
            className="logout-confirm-btn"
            onClick={() => {
              handleLogout(); // your existing logout logic
              setShowLogoutModal(false);
            }}
          >
            Logout
          </button>
          <button
            className="logout-cancel-btn"
            onClick={() => setShowLogoutModal(false)}
          >
            Cancel
          </button>
        </div>
      </div>
    </div>
  )}

      {modalOpen && (
        <div className="reset-modal-overlay">
          <div className="reset-modal">
            <img src={logo} alt="Velvet Spoon" />
            <h3 className="reset-modal-heading">Reset Password</h3>

            <div className="reset-modal-input-group">
              <label>Email</label>
              <input
                type="email"
                placeholder="Enter email"
                value={resetEmail}
                onChange={(e) => setResetEmail(e.target.value)}
              />
            </div>

            <div className="reset-modal-input-group">
              <label>New Password</label>
              <div className="reset-modal-password-wrapper">
                <input
                  type={showNewPassword ? "text" : "password"}
                  placeholder="Enter new password"
                  value={newPassword}
                  onChange={(e) => setNewPassword(e.target.value)}
                />
                <span
                  className="reset-modal-eye-icon"
                  onClick={() => setShowNewPassword(!showNewPassword)}
                >
                  {showNewPassword ? <FaEyeSlash /> : <FaEye />}
                </span>
              </div>
            </div>

            <div className="reset-modal-input-group">
              <label>Confirm Password</label>
              <div className="reset-modal-password-wrapper">
                <input
                  type={showConfirmPassword ? "text" : "password"}
                  placeholder="Confirm new password"
                  value={confirmPassword}
                  onChange={(e) => setConfirmPassword(e.target.value)}
                />
                <span
                  className="reset-modal-eye-icon"
                  onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                >
                  {showConfirmPassword ? <FaEyeSlash /> : <FaEye />}
                </span>
              </div>
            </div>

      <div className="reset-modal-button-group">
        <button onClick={handlePasswordReset} className="reset-modal-save-btn">
          Reset
        </button>
        <button onClick={() => setModalOpen(false)} className="reset-modal-cancel-btn">
          Cancel
        </button>
      </div>
          </div>
        </div>
      )}
      {personalModalOpen && (
    <div className="reset-modal-overlay">
      <div className="reset-modal">
        <h3>Edit Personal Details</h3>

        <div className="reset-modal-input-group">
          <label>Full Name</label>
          <input
            type="text"
            value={personalDetails.fullName}
            onChange={(e) =>
              setPersonalDetails({ ...personalDetails, fullName: e.target.value })
            }
          />
        </div>

        <div className="reset-modal-input-group">
          <label>Email</label>
          <input
            type="email"
            value={personalDetails.email}
            onChange={(e) =>
              setPersonalDetails({ ...personalDetails, email: e.target.value })
            }
          />
        </div>

        <div className="reset-modal-input-group">
          <label>Phone</label>
          <input
            type="tel"
            value={personalDetails.phone}
            onChange={(e) =>
              setPersonalDetails({ ...personalDetails, phone: e.target.value })
            }
          />
        </div>

        <div className="reset-modal-input-group">
          <label>Date of Birth</label>
          <input
            type="date"
            value={personalDetails.dob}
            onChange={(e) =>
              setPersonalDetails({ ...personalDetails, dob: e.target.value })
            }
          />
        </div>

        <div className="reset-modal-button-group">
          <button
            onClick={() => {
              handleSavePersonalDetails();
              setPersonalModalOpen(false);
            }}
            className="reset-modal-save-btn"
          >
            Save Changes
          </button>
          <button onClick={() => setPersonalModalOpen(false)} className="reset-modal-cancel-btn">
            Cancel
          </button>
        </div>
      </div>
    </div>
  )}
  {restaurantModalOpen && (
    <div className="reset-modal-overlay">
      <div className="reset-modal">
        <h3 className="reset-modal-heading">Edit Restaurant Details</h3>

        <div className="reset-modal-input-group">
          <label>Restaurant Name</label>
          <input
            value={restaurantName}
            onChange={(e) => setRestaurantName(e.target.value)}
          />
        </div>

        <div className="reset-modal-input-group">
          <label>Email</label>
          <input
            type="email"
            value={restaurantEmail}
            onChange={(e) => setRestaurantEmail(e.target.value)}
          />
        </div>

        <div className="reset-modal-input-group">
          <label>Phone Number</label>
          <input
            value={restaurantPhone}
            onChange={(e) => setRestaurantPhone(e.target.value)}
          />
        </div>

        <div className="reset-modal-input-group">
          <label>Opening Hours</label>
          <input
            value={restaurantHours}
            onChange={(e) => setRestaurantHours(e.target.value)}
          />
        </div>

        <div className="reset-modal-input-group">
          <label>Location</label>
          <input
            value={restaurantLocation}
            onChange={(e) => setRestaurantLocation(e.target.value)}
          />
        </div>

        <div className="reset-modal-button-group">
          <button
            className="reset-modal-save-btn"
            onClick={() => {
              handleSaveRestaurant();
              setRestaurantModalOpen(false);
            }}
          >
            Save Changes
          </button>
          <button
            className="reset-modal-cancel-btn"
            onClick={() => setRestaurantModalOpen(false)}
          >
            Cancel
          </button>
        </div>
      </div>
    </div>
  )}
  </div>
        );
      };
  export default Settings;