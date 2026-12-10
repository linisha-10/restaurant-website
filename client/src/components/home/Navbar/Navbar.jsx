import './Navbar.css';
import logo from "../../../assets/logo.png";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { useCart } from "../../../context/CartContext";
import { useState, useRef, useEffect } from "react";
import { FaBars } from "react-icons/fa";
import { HiOutlineShoppingBag } from "react-icons/hi";

export default function Navbar() {
  const navigate = useNavigate();
  const location = useLocation();
  const { cartItemCount } = useCart();
  const [menuOpen, setMenuOpen] = useState(false);
  const isAdminPage = location.pathname.startsWith("/admin");
  const navbarRef = useRef(null);
  const [navbarHeight, setNavbarHeight] = useState(0);

  useEffect(() => {
    if (navbarRef.current) {
      setNavbarHeight(navbarRef.current.offsetHeight);
      if (!isAdminPage) {
        document.body.style.paddingTop = `${navbarRef.current.offsetHeight}px`;
      }
    }
    return () => {
      document.body.style.paddingTop = '0';
    };
  }, [isAdminPage]);

  const toggleMenu = () => setMenuOpen(!menuOpen);
  const closeMenu = () => setMenuOpen(false);

  return (
    <nav 
      ref={navbarRef}
      className={`navbar ${!isAdminPage ? "fixed" : ""}`}
    >
      <div className="navbar-content">
        <div className="navbar-left">
          <img 
            src={logo} 
            alt="Velvet Spoon" 
            className="logo" 
            onClick={() => navigate("/")}
          />
        </div>

        <div className="mobile-icons">
          <Link to="/cart" className="cart-link">
            <HiOutlineShoppingBag size={24} />
            {cartItemCount > 0 && <span className="cart-count">{cartItemCount}</span>}
          </Link>
          <div className="hamburger" onClick={toggleMenu}>
            {menuOpen ? (
              <span style={{ fontSize: "28px", fontWeight: "bold", color: "brown" }}>
                ×
              </span>
            ) : (
              <FaBars size={25} style={{color:"brown"}}/>
            )}
          </div>
        </div>

        <ul className={`navbar-links ${menuOpen ? "open" : ""}`}>
          <li><Link to="/" onClick={closeMenu} className={location.pathname === "/" ? "active-link" : ""}>Home</Link></li>
          <li><Link to="/menu" onClick={closeMenu} className={location.pathname === "/menu" ? "active-link" : ""}>Menu</Link></li>
          <li><Link to="/gallery" onClick={closeMenu} className={location.pathname === "/gallery" ? "active-link" : ""}>Gallery</Link></li>
          <li><Link to="/orders" onClick={closeMenu} className={location.pathname === "/orders" ? "active-link" : ""}>Orders</Link></li>
          <li><Link to="/contact" onClick={closeMenu} className={location.pathname === "/contact" ? "active-link" : ""}>Contact</Link></li>
        </ul>
        
        <div className="cart-desktop">
          <Link to="/cart" className="cart-link">
            <HiOutlineShoppingBag size={30} style={{marginRight:"12px"}}/>
            {cartItemCount > 0 && <span className="cart-count" style={{marginRight:"16px"}}>{cartItemCount}</span>}
          </Link>
        </div>

        <div className="navbar-right">
          <Link to="/reservation">
            <button className="reserve-button navbar-reserve-btn" style={{backgroundColor:"rgba(207, 8, 8, 1)",color:"white"}}> 
              Reserve Table
            </button>
          </Link>
        </div>
      </div>
    </nav>
  );
}