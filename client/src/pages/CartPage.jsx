import React, { useState } from "react";
import { useCart } from "@/context/CartContext";
import { Link, useNavigate } from "react-router-dom";
import TrashIcon from "@/assets/delete.png";
import "./CartPage.css";
import Cart from '../assets/shopping-cart.png';
import burgerPic from '../assets/burger_pic.png';

const CartPage = () => {
  const {
    cartItems,
    updateQuantity,
    removeFromCart,
    cartTotal,
    clearCart,
  } = useCart();

  const [showOrderForm, setShowOrderForm] = useState(false);
  const [loading, setLoading] = useState(false);
  const [orderDetails, setOrderDetails] = useState({
    name: "",
    phone: "",
    address: "",
    datetime: "",
    paymentType: "",
  });

  const calculateDiscount = (item) => {
    const totalPrice = item.price * item.quantity;
    if (item.price > 20) return totalPrice * 0.10;
    if (item.price > 10) return totalPrice * 0.05;
    return 0;
  };

  const subtotal = cartItems.reduce((acc, item) => acc + item.price * item.quantity, 0);
  const discount = cartItems.reduce((acc, item) => acc + calculateDiscount(item), 0);
  const TAX_RATE = 0.1;
  const taxAmount = (subtotal - discount) * TAX_RATE;
  const totalAmount = subtotal - discount + taxAmount;

  const navigate = useNavigate();

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setOrderDetails((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    const orderData = {
      customerName: orderDetails.name,
      phone: orderDetails.phone,
      address: orderDetails.address,
      datetime: orderDetails.datetime,
      paymentType: orderDetails.paymentType,
      items: cartItems,
      total: totalAmount,
      status: "Pending",
      createdAt: new Date().toISOString(),
    };

    try {
      const res = await fetch("http://localhost:5000/api/orders", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(orderData),
      });

      const data = await res.json();

      if (res.status === 201 || res.ok) {
        clearCart();
        setShowOrderForm(false);
        navigate("/order-success"); 
      } else {
        console.error("Server error:", data);
        alert("Failed to place order. Try again.");
      }
    } catch (error) {
      console.error("Network error:", error);
      alert("Something went wrong. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="cart-page">
      <h2 className="cart-heading">Your Cart</h2>

      {cartItems.length === 0 ? (
        <div>
          <img src={Cart} alt="Empty Cart" className="empty-cart-img" />
          <h2 className="empty-heading">Your cart is empty</h2>
          <div className="empty-subtext">
            <p className="subs-text">Let's add some delicious food!</p>
            <img src={burgerPic} alt="Food" className="food-icon" />
          </div>
          <Link to="/menu" className="browse-menu-btn">View Menu</Link>
        </div>
      ) : (
        <>
          <div className="cart-items-list">
            {cartItems.map((item, index) => (
              <div className="cart-item" key={index}>
                <img src={item.image} alt={item.name} className="cart-img" />
                <div className="cart-info">
                  <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
                    <h4 className="dish-name" style={{ margin: 0 }}>{item.name}</h4>
                    {item.rating > 4 && (
                      <span
                        className="offers"
                        style={{
                          backgroundColor: "#e1f7e7ff",
                          color: "#137333",
                          fontSize: "15px",
                          fontWeight: "bold",
                          borderRadius: "999px",
                          padding: "2px 10px",
                          marginLeft: "350px",
                          display: "inline-block"
                        }}
                      >
                        {item.price > 20 ? "10% Off" : item.price > 10 ? "5% Off" : null}
                      </span>
                    )}
                  </div>
                  <p className="food-desc">{item.description}</p>
                  <div className="qty-price">
                    <div className="qty-control">
                      <button
                        onClick={() => {
                          if (item.quantity > 1) {
                            updateQuantity(item.name, -1);
                          }
                        }}
                      >
                        -
                      </button>
                      <span>{item.quantity}</span>
                      <button onClick={() => updateQuantity(item.name, 1)}>+</button>
                    </div>
                    <div className="price-section">
                      {item.price > 10 ? (
                        <>
                          <span style={{ textDecoration: "line-through", color: "black", marginRight: "8px", fontSize: "19px" }}>
                            ${(item.price * item.quantity).toFixed(2)}
                          </span>
                          <span style={{ color: "#c80505", fontWeight: "bold", fontSize: "21px" }}>
                            ${(item.price > 20
                              ? item.price * item.quantity * 0.9
                              : item.price * item.quantity * 0.95).toFixed(2)}
                          </span>
                        </>
                      ) : (
                        <span style={{ fontWeight: "bold", color: "#c80505", fontSize: "21px" }}>
                          ${(item.price * item.quantity).toFixed(2)}
                        </span>
                      )}
                    </div>
                  </div>
                </div>
                <button className="delete" onClick={() => removeFromCart(item.name)}>
                  <img src={TrashIcon} alt="Delete" className="delete-icon" />
                </button>
              </div>
            ))}
          </div>

          <Link to="/menu" className="add-more-items">Add more items</Link>

          <div className="Box" style={{
            background: "#fff",
            padding: "20px 24px",
            borderRadius: "16px",
            boxShadow: "0 2px 10px rgba(0,0,0,0.08)",
            maxWidth: "400px",
            marginLeft: "auto"
          }}>
            <div style={{ display: "flex", justifyContent: "space-between", fontSize: "18px", marginBottom: "10px" }}>
              <span style={{ fontSize: "22px" }}>Subtotal</span>
              <span style={{ fontSize: "22px" }}>${subtotal.toFixed(2)}</span>
            </div>

            {discount > 0 && (
              <div style={{ display: "flex", justifyContent: "space-between", fontSize: "18px", marginBottom: "10px", color: "green" }}>
                <span style={{ fontSize: "22px" }}>Discount</span>
                <span style={{ fontSize: "22px" }}>- ${discount.toFixed(2)}</span>
              </div>
            )}

            <div style={{ display: "flex", justifyContent: "space-between", fontSize: "18px", marginBottom: "10px" }}>
              <span style={{ fontSize: "22px" }}>Tax (10%)</span>
              <span style={{ fontSize: "22px" }}>${taxAmount.toFixed(2)}</span>
            </div>

            <div style={{
              display: "flex",
              justifyContent: "space-between",
              fontSize: "22px",
              fontWeight: "bold",
              borderTop: "2px solid #ddd",
              paddingTop: "12px",
              color: "#c80505"
            }}>
              <p style={{ fontFamily: "serif", fontSize: "25px" }}>Total</p>
              <p className="marks">${totalAmount.toFixed(2)}</p>
            </div>
            
            {discount > 0 && (
              <p style={{ marginTop: "8px", color: "#1c6e33ff", fontSize: "20px", fontWeight: "500" }}>
                You save ${discount.toFixed(2)} on this order 🎉
              </p>
            )}

            <button
              onClick={() => setShowOrderForm(true)}
              style={{
                width: "100%",
                marginTop: "16px",
                padding: "12px",
                backgroundColor: "#c80505",
                color: "#fff",
                border: "none",
                borderRadius: "10px",
                fontSize: "18px",
                cursor: "pointer",
              }}
            >
              Proceed to checkout
            </button>
          </div>
        </>
      )}

      {cartItems.length > 0 && showOrderForm && (
        <div className="order-form-slideup">
          <form onSubmit={handleSubmit}>
            <h3 className="details">Complete Your Order</h3>

            <div className="form-row">
              <div className="space">
                <label>Name</label>
                <input type="text" name="name" value={orderDetails.name} onChange={handleInputChange} placeholder="Enter your full name" required />
              </div>
              <div>
                <label>Phone Number</label>
                <input type="tel" name="phone" value={orderDetails.phone} onChange={handleInputChange} placeholder="Enter your phone number" required />
              </div>
            </div>

            <div className="form-row">
              <div className="space">
                <label>Address</label>
                <textarea name="address" value={orderDetails.address} onChange={handleInputChange} rows={3} placeholder="Enter your address" required />
              </div>
            </div>

            <div className="form-row">
              <div className="space">
                <label>Date & Time</label>
                <input type="datetime-local" name="datetime" value={orderDetails.datetime} onChange={handleInputChange} required />
              </div>
              <div className="space">
                <label>Payment Type</label>
                <select name="paymentType" value={orderDetails.paymentType} onChange={handleInputChange} required>
                  <option value="" disabled>Select payment method</option>
                  <option>Cash On Delivery</option>
                </select>
              </div>
            </div>
            <button type="submit" className="submit-order-btn" disabled={loading}>
              {loading ? "Placing Order..." : "Place Order"}
            </button>
          </form>
        </div>
      )}
    </div>
  );
};

export default CartPage;