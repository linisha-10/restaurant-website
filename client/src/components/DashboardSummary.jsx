import React, { useState, useEffect } from 'react';
import './DashboardSummary.css';
import StaffList from './StaffList';
import Dashboard from './Dashboard';
import Reservations from './Reservations';
import AdminMenuManagement from './AdminMenuManagement';
import { FaChevronDown } from 'react-icons/fa';
import Building from '../assets/building.png';
import Order from '../assets/order.png';
import CalendarCheck from '../assets/calendar-check.png';
import ForkKnife from '../assets/forkknife.png';
import TwoPeople from '../assets/twopeople.png';
import Gear from '../assets/gear.png';
import logo from '../assets/logo.png';
import AdminOrders from './AdminOrders';
import Settings from './Settings';
import { AiOutlineUser, AiOutlineBarChart, AiOutlineLogout } from "react-icons/ai";
import { FiUsers, FiCreditCard } from "react-icons/fi";
import { FaUser } from "react-icons/fa";
import { useNavigate } from 'react-router-dom';

    const AdminDashboard = () => {
      const navigate = useNavigate();
      const [active, setActive] = useState('Dashboard');
      const [showDropdown, setShowDropdown] = useState(false);
      const [profileImage, setProfileImage] = useState(null);
      const [staffList, setStaffList] = useState([]);
      const [adminInfo, setAdminInfo] = useState(null);
      const [sidebarOpen, setSidebarOpen] = useState(false);

      const menu = [
        { key: 'Dashboard', iconSrc: Building, title: 'Dashboard' },
        { key: 'Orders', iconSrc: Order, title: 'Orders' },
        { key: 'Reservation', iconSrc: CalendarCheck, title: 'Reservation' },
        { key: 'Menu', iconSrc: ForkKnife, title: 'Menu' },
        { key: 'Staff', iconSrc: TwoPeople, title: 'Staff' },
        { key: 'Settings', iconSrc: Gear, title: 'Settings' },
      ];

useEffect(() => {
    const token = localStorage.getItem("adminToken");

    if (!token) {
      navigate("/admin/login");
      return;
    }

    fetch("http://localhost:5000/api/admin/dashboard", {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    })
      .then((res) => {
        if (!res.ok) throw new Error("Unauthorized");
        return res.json();
      })
      .then((data) => {
        console.log("Access granted:", data);
      })
      .catch((err) => {
        console.error(err);
        localStorage.removeItem("adminToken");
        navigate("/admin/login");
      });

    fetch("http://localhost:5000/api/staff")
      .then((res) => res.json())
      .then((data) => setStaffList(data))
      .catch((err) => console.error(err));
  }, []);      
  
   useEffect(() => {
    const isLoggedIn = localStorage.getItem("adminToken"); 

    if (!isLoggedIn) {
      navigate("/admin/login");
    }

    window.history.pushState(null, "", window.location.href);
    window.onpopstate = function () {
      window.history.go(1);
    };
  }, []);
  
  
  
const handleLogout = () => {
        localStorage.removeItem("adminToken");
        window.location.href = "/admin/login";
      };
      
useEffect(() => {
  const updateProfileImage = () => {
    const image = localStorage.getItem("profileImage");
    setProfileImage(image);
  };

  updateProfileImage(); 

  window.addEventListener("profileImageUpdated", updateProfileImage);

  return () => {
    window.removeEventListener("profileImageUpdated", updateProfileImage);
  };
}, []);


      return (
        <div className="admin-layout">
<aside className={`sidebar ${sidebarOpen ? 'open' : ''}`}>
<div className="close-btn" onClick={() => setSidebarOpen(false)}>
  ✖
</div>
 <div className="brand">
              <img src={logo} alt="Logo" className="brand-logo" />
            </div>     
            
            <nav className="menu">
              {menu.map((item) => (
                <button
                  key={item.key}
                  className={`menu-item ${active === item.key ? 'active' : ''}`}
                  onClick={() => setActive(item.key)}
                >
                  <span className="icon">
                    <img
                      src={item.iconSrc}
                      alt={item.title}
                      className={`menu-img-icon ${active === item.key ? 'active-icon' : ''}`}
                    />
                  </span>
                  <span className={`title ${active === item.key ? 'active-text' : ''}`}>
                    {item.title}
                  </span>
                </button>
              ))}
            </nav>
          </aside>

          <div className="content">
            <header className="topbar">
<button className="hamburger-icon" onClick={() => setSidebarOpen(!sidebarOpen)}>
  {sidebarOpen ? '✖' : '☰'}
</button>
{sidebarOpen && (
  <div className="overlay" onClick={() => setSidebarOpen(false)}></div>
)}
 <h2>{active === 'Dashboard' ? 'Admin' : active}</h2>
    <div className="topbar-profile">
      <button
        className="logout-btn"
        onClick={() => {
          localStorage.removeItem("adminToken");
          window.location.href = "/admin/login";
        }}
      >
        Log Out
      </button>

      <div
        className="admin-profile"
        onClick={() => setShowDropdown((prev) => !prev)}
      >
<div className="admin-profile" onClick={() => setShowDropdown((prev) => !prev)}>
  {profileImage ? (
    <img
      src={profileImage}
      alt="Admin"
      className="profile-avatar"
      onError={(e) => {
        e.target.onerror = null;
        setProfileImage(null);
      }}
    />
  ) : (
    <FaUser className="profile-avatar-icon" />
  )}
</div>
        <FaChevronDown className={`dropdown-icon ${showDropdown ? 'rotate' : ''}`} />
      </div>

    {showDropdown && (
      <div className="dropdown-menu">
        <button className="dropdown-item" onClick={() => setActive('Settings')}>
          <AiOutlineUser className="dropdown-icon-left" /> My Profile
        </button>

        <button className="dropdown-item" onClick={() => setActive('Staff')}>
          <FiUsers className="dropdown-icon-left" /> Manage Staff
        </button>

        <button className="dropdown-item" onClick={() => setActive('Dashboard')}>
          <AiOutlineBarChart className="dropdown-icon-left" /> Dashboard Analytics
        </button>

        <button className="dropdown-item" onClick={handleLogout}>
          <AiOutlineLogout className="dropdown-icon-left" /> Sign Out
        </button>
      </div>
    )}
    </div>
      </header>
      <main className="main-area">
              {active === 'Dashboard' && (
                <div className="dashboard-container">
                  <Dashboard />
                  {adminInfo && (
                    <p style={{ marginTop: "10px", fontStyle: "italic", color: "#555" }}>
                    </p>
                  )}
                </div>
              )}
    {active === "Orders" && (
      <div className='orders-container'>
        <AdminOrders />
      </div>
    )}
    {
      active === "Settings"  && (
      <div className='order-container'>
        <Settings/>
      </div>
      )
    }
    {active === 'Reservation' && (
      <div className="reservations-container">
                  <Reservations />
                </div>
              )}

              {active === 'Staff' && (
                <div className="staff-management-container">
                  <StaffList />
                </div>
              )}

              {active === 'Menu' && (
                <div className="menu-management-container">
                  <AdminMenuManagement />
                </div>
              )}
            </main>
          </div>
        </div>
      );
    };

    export default AdminDashboard;
