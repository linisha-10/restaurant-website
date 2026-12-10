import React, { useEffect, useState } from "react";
import { FaSearch } from "react-icons/fa";
import "./AdminOrders.css";
import editIcon from "../assets/write-message.png";
import deleteIcon from "../assets/delete.png";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

const AdminOrders = () => {
  const [selectedDate, setSelectedDate] = useState("");
  const [showDeleteModal, setShowDeleteModal] = useState(false);
  const [orderToDelete, setOrderToDelete] = useState(null);
  const [orders, setOrders] = useState([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 5;
  const TAX_RATE = 0.1; 
  const calculateItemDiscount = (item) => {
    if (item.price > 20) return 10;
    if (item.price > 10) return 5;
    return 0;
  };

  const processedOrders = orders.map(order => {
    const itemsWithDiscount = order.items.map(item => ({
      ...item,
      discountPercent: calculateItemDiscount(item),
      discountAmount: (item.price * item.quantity) * (calculateItemDiscount(item) / 100)
    }));

    const subtotal = itemsWithDiscount.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    const discount = itemsWithDiscount.reduce((sum, item) => sum + item.discountAmount, 0);
    const tax = (subtotal - discount) * TAX_RATE;
    const finalPrice = subtotal - discount + tax;

    return {
      ...order,
      items: itemsWithDiscount,
      subtotal,
      discount,
      tax,
      finalPrice,
      offer: itemsWithDiscount.some(item => item.discountPercent > 0) ? 
        Math.max(...itemsWithDiscount.map(item => item.discountPercent)) : 0
    };
  });

  const filteredOrders = processedOrders.filter((order) => {
    const matchName = order.customerName.toLowerCase().includes(searchTerm.toLowerCase());
    const matchDate = selectedDate ? 
      new Date(order.createdAt).toISOString().slice(0, 10) === selectedDate : true;
    return matchName && matchDate;
  });

  const totalPages = Math.ceil(filteredOrders.length / itemsPerPage);
  const indexOfLastItem = currentPage * itemsPerPage;
  const indexOfFirstItem = indexOfLastItem - itemsPerPage;
  const currentItems = filteredOrders.slice(indexOfFirstItem, indexOfLastItem);

  const handleNext = () => {
    if (currentPage < totalPages) setCurrentPage(prev => prev + 1);
  };

  const handlePrev = () => {
    if (currentPage > 1) setCurrentPage(prev => prev - 1);
  };

  useEffect(() => {
    fetch("http://localhost:5000/api/orders")
      .then(res => res.json())
      .then(data => setOrders(data))
      .catch(err => console.error("Error fetching orders:", err));
  }, []);

  const handleStatusChange = async (orderId, newStatus) => {
    try {
      const res = await fetch(`http://localhost:5000/api/orders/${orderId}/status`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ status: newStatus }),
      });

      if (res.ok) {
        setOrders(prev => prev.map(order => 
          order._id === orderId ? { ...order, status: newStatus } : order
        ));
        toast.success(`Order ${orderId} status updated to ${newStatus}`);
      } else {
        toast.error("Failed to update order status");
      }
    } catch (err) {
      console.error("Error updating status:", err);
      toast.error("Something went wrong while updating status");
    }
  };

  const handleDeleteClick = (orderId) => {
    setOrderToDelete(orderId);
    setShowDeleteModal(true);
  };

  const confirmDelete = async () => {
    try {
      const res = await fetch(`http://localhost:5000/api/orders/${orderToDelete}`, {
        method: "DELETE",
      });

      if (res.ok) {
        setOrders(prev => prev.filter(order => order._id !== orderToDelete));
        toast.success("Order deleted successfully!");
      } else {
        toast.error("Failed to delete the order.");
      }
    } catch (err) {
      console.error("Error deleting order:", err);
      toast.error("Something went wrong.");
    } finally {
      setShowDeleteModal(false);
      setOrderToDelete(null);
    }
  };

  const headerStyle = {
    color: "black",
    fontSize: "18px",
    fontFamily: "serif",
    fontWeight: "lighter",
  };

  return (
    <div className="admin1-orders">
      <h2 className="order-heading">Orders</h2>

      <div className="top1-bar">
        <div className="search-container">
          <FaSearch className="search2-icon" />
          <input 
            className="search-box"
            type="text"
            placeholder="Search by customer name"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>

        <div className="filter-section">
          <label htmlFor="dateFilter">Filter by Date:</label>
          <input
            type="date"
            id="dateFilter"
            value={selectedDate}
            onChange={(e) => setSelectedDate(e.target.value)}
          />
          {selectedDate && (
            <button className="clear-date-btn" onClick={() => setSelectedDate("")}>
              Clear
            </button>
          )}
        </div>
      </div>

      {filteredOrders.length === 0 ? (
        <div className="no-orders-message">
          No orders placed at the moment.
        </div>
      ) : (
        <div>
          <div className="table-wrapper">
            <table className="orders-table">
              <thead className="Main-heading">
                <tr>
                  <th style={headerStyle}>Order No</th>
                  <th style={headerStyle}>Order ID</th>
                  <th style={headerStyle}>Date & Time</th>
                  <th style={headerStyle}>Name</th>
                  <th style={headerStyle}>Address</th>
                  <th style={headerStyle}>Phone</th>
                  <th style={headerStyle}>Subtotal</th>
                  <th style={headerStyle}>Discount</th>
                  <th style={headerStyle}>Tax (10%)</th>
                  <th style={headerStyle}>Final Price</th>
                  <th style={headerStyle}>Status</th>
                  <th style={headerStyle}>Actions</th>
                </tr>
              </thead>
              <tbody>
                {currentItems.map((order, index) => (
                  <tr key={order._id}>
                    <td>{indexOfFirstItem + index + 1}</td>
                    <td className="order-id-cell">{order._id.slice(-6)}</td>
                    <td>
                      {new Date(order.createdAt).toLocaleString("en-US", {
                        month: "short",
                        day: "numeric",
                        year: "numeric",
                        hour: "2-digit",
                        minute: "2-digit"
                      })}
                    </td>
                    <td>{order.customerName}</td>
                    <td className="address-cell">{order.address.substring(0, 15)}...</td>
                    <td>{order.phone}</td>
                    <td>${order.subtotal.toFixed(2)}</td>
                    <td>-${order.discount.toFixed(2)}</td>
                    <td>${order.tax.toFixed(2)}</td>
                    <td>${order.finalPrice.toFixed(2)}</td>
                    <td>
                      <select
                        value={order.status}
                        onChange={(e) => handleStatusChange(order._id, e.target.value)}
                      >
                        <option value="Pending">Pending</option>
                        <option value="Prepared">Prepared</option>
                        <option value="Delivered">Delivered</option>
                        <option value="Cancelled">Cancelled</option>
                      </select>
                    </td>
                    <td className="actions">
                      <img
                        src={deleteIcon}
                        alt="Delete"
                        onClick={() => handleDeleteClick(order._id)}
                      />
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="pagination-wrapper">
            <button
              className="pagination-btn"
              disabled={currentPage === 1}
              onClick={handlePrev}
            >
              Prev
            </button>

            <span className="pagination-info">
              Page {currentPage} of {totalPages}
            </span>

            <button
              className="pagination-btn"
              disabled={currentPage === totalPages}
              onClick={handleNext}
            >
              Next
            </button>
          </div>
        </div>
      )}

      {showDeleteModal && (
        <div className="modal1-overlay">
          <div className="modal1">
            <p>Are you sure you want to delete this order?</p>
            <div className="modal1-buttons">
              <button className="yes-btn" onClick={confirmDelete}>Yes</button>
              <button className="no-btn" onClick={() => setShowDeleteModal(false)}>No</button>
            </div>
          </div>
        </div>
      )}

      <ToastContainer position="bottom-right" autoClose={3000} />
    </div>
  );
};

export default AdminOrders;