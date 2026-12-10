  import React, { useEffect, useState } from "react";
  import axios from "axios";
  import { IoIosArrowForward } from "react-icons/io";
  import {
      IoCheckmarkDoneCircleOutline,
      IoTimeOutline,
      IoFastFoodOutline,
      IoCloseCircleOutline,
    } from "react-icons/io5";
  import { AiOutlineDown } from "react-icons/ai";
  import "./OrderPage.css"; 

    const OrdersPage = () => {
    const [openModalIndex, setOpenModalIndex] = useState(null);
  const [selectedItemDetails, setSelectedItemDetails] = useState(null);

      const [orders, setOrders] = useState([]);
      useEffect(() => {
        const fetchOrders = async () => {
          try {
            const response = await axios.get("http://localhost:5000/api/orders");
            setOrders(response.data); 
          } catch (error) {
            console.error("Error fetching orders:", error);
          }
        };

        fetchOrders();
      }, []);
    const getStatusIcon = (status) => {
      switch (status?.toLowerCase()) {
        case "delivered":
          return <IoCheckmarkDoneCircleOutline className="status-icon delivered" />;
        case "pending":
          return <IoTimeOutline className="status-icon pending" />;
        case "prepared":
          return <IoFastFoodOutline className="status-icon prepared" />;
        case "cancelled":
          return <IoCloseCircleOutline className="status-icon cancelled" />;
        default:
          return <IoTimeOutline className="status-icon pending" />;
      }
    };

    
      return (
        <div className="orders-page">
          <h2 className="orders-heading">All Orders</h2>

          {orders.length === 0 ? (
            <p className="no-orders">You haven't placed any orders yet.</p>
          ) : (
            <div className="orders-list">
              {orders.map((order, index) => (
                <div className="order-card" key={index}>
                  <div className="order-summary-top">
                    <div className="order-top-left">
                      <div>
                        <div className="summary-label">ORDER PLACED</div>
                        <div className="summary-value">
                          {new Date(order.createdAt).toLocaleDateString("en-GB", {
                            day: "numeric",
                            month: "long",
                            year: "numeric",
                          })}
                        </div>
                      </div>
    <div>
    <div className="summary-label">
      TOTAL 
      <AiOutlineDown 
      className="down-arrow-icon" 
      onClick={() => setOpenModalIndex(index)} 
      style={{ cursor: "pointer" }} 
    />

    </div>
      <div className="summary-value">${order.total.toFixed(2)}</div>
    </div>
        </div>

        <div className="order-top-right">

    {openModalIndex === index && (() => {
      const subtotal = order.items.reduce(
        (acc, item) => acc + item.price * item.quantity,
        0
      );
let discount = 0;
  if (subtotal > 20) {
    discount = subtotal * 0.1; 
  } else if (subtotal > 10) {
    discount = subtotal * 0.05; 
  }

  const taxRate = 0.1;
  const taxAmount = subtotal * taxRate;
  const total = subtotal - discount + taxAmount;    

return (
<div className="floating-summary-overlay" onClick={() => setOpenModalIndex(null)}>
  <div className="floating-summary-box" onClick={(e) => e.stopPropagation()}>
    <div className="summary-pointer" />
    <button className="summary-close-btn" onClick={() => setOpenModalIndex(null)}>×</button>

    <h3 className="summary-title">Order Summary</h3>

    {order.items.map((item, i) => (
      <div key={i} className="summary-item-row">
        <p>{item.name} (x{item.quantity})</p>
        <p>${(item.price * item.quantity).toFixed(2)}</p>
      </div>
    ))}

    <div className="summary-line">
      <p>Discount</p>
      <p>- ${discount.toFixed(2)}</p>
    </div>

    <div className="summary-line">
      <p>Tax</p>
      <p>${taxAmount.toFixed(2)}</p>
    </div>

    <div className="summary-line total-row">
      <p>Total Paid</p>
      <p>${order.total.toFixed(2)}</p>
    </div>

    <div className="summary-payment-method">
      <p>Payment Method :</p>
      <p>{order.paymentMethod || "Cash on Delivery"}</p>
    </div>
  </div>
</div>
      );
    })
    ()}
        <div className="order-id">ORDER id : {order._id}</div>
                    </div>
                  </div>

                  <div className="order-header">
                    {getStatusIcon(order.status)}
                    <span className={`status-text ${order.status?.toLowerCase()}`}>
                      {order.status || "Pending"}
                    </span>
                  </div>

                  {order.items.map((item, idx) => (
                    <div className="order-item" key={idx}>
                      <img src={item.image} alt={item.name} className="order-img" />
                      <div className="order-info">
                        <h4 className="dishes-name">{item.name}</h4>
                        <p className="dishes-desc">{item.description}</p>
                        <p className="dishes-qty">Qty: {item.quantity}</p>
                      </div>
  <div className="arrow-icon" onClick={() => setSelectedItemDetails({ order, item })}>
    <IoIosArrowForward size={24} color="#888" />
  </div>
                    </div>
                  ))}
                </div>
              ))}
            </div>
          )}
  {selectedItemDetails && (
    <div className="order-modal-overlay" onClick={() => setSelectedItemDetails(null)}>
      <div className="order-modal-card" onClick={(e) => e.stopPropagation()}>
        <button className="order-modal-close" onClick={() => setSelectedItemDetails(null)}>×</button>

        <h3 className="orders-modal-title">Order Details</h3>

                  <div className="orders-details-box">

        <p style={{marginBottom:"10px"}}>Dish Name: {selectedItemDetails.item.name}</p>
        <p style={{marginBottom:"10px"}}>Quantity: {selectedItemDetails.item.quantity}</p>
        <p style={{marginBottom:"10px"}}>Price: ${(selectedItemDetails.item.price * selectedItemDetails.item.quantity).toFixed(2)}</p>
  </div>
        {(() => {
          const price = selectedItemDetails.item.price;
          const quantity = selectedItemDetails.item.quantity;
          const subtotal = price * quantity;

          const discount = selectedItemDetails.order.discount || 1;
          const tax = selectedItemDetails.order.tax || 0.1;
          const total = selectedItemDetails.order.total || (subtotal - discount + tax);

          return (
            <>
  <div className="orders-details-box">
    <div className="order-modal-item">
      <p>Subtotal:</p>
      <p>${subtotal.toFixed(2)}</p>
    </div>
    <div className="order-modal-item">
      <p>Discount:</p>
      <p>${discount.toFixed(2)}</p>
    </div>
    <div className="order-modal-item">
      <p>Tax:</p>
      <p>${tax.toFixed(2)}</p>
    </div>
  <div className="order-modal-item" style={{ fontWeight: '600' }}>
    <p>Total Paid:</p>
    <p>${total.toFixed(2)}</p>
  </div>
  </div>
            </>
          );
        })()}  
          <hr />      
  <div className="orders-details-box">
    <div className="order-modal-item">
      <p>Customer Name:</p>
      <p>{selectedItemDetails.order.customerName}</p>
    </div>
    <div className="order-modal-item">
      <p>Phone:</p>
      <p>{selectedItemDetails.order.phone || "N/A"}</p>
    </div>
    <div className="order-modal-item">
      <p>Address:</p>
      <p>{selectedItemDetails.order.address || "N/A"}</p>
    </div>
    <div className="order-modal-item">
      <p>Payment Method:</p>
      <p>{selectedItemDetails.order.paymentMethod || "Cash on Delivery"}</p>
    </div>
    <div className="order-modal-item">
      <p>Order Date:</p>
<p>
  {new Date(selectedItemDetails.order.createdAt).toLocaleString('en-US', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
    hour: 'numeric',
    minute: '2-digit',
    hour12: true
  })}
</p>
 </div>
  </div>
      </div>
    </div>
  )}
</div>
      );
    };

    export default OrdersPage;
