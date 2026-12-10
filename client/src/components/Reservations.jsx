  import React, { useEffect, useState } from "react";
  import "./Reservations.css";
  import DeleteIcon from "../assets/delete.png";
import { FaSearch, FaFilter } from "react-icons/fa";
import { ToastContainer, toast } from 'react-toastify';
  import axios from 'axios';

  const AdminReservations = () => {
    const [reservations, setReservations] = useState([]);
    const [filtered, setFiltered] = useState([]);
    const [searchTerm, setSearchTerm] = useState("");
    const [currentPage, setCurrentPage] = useState(1);
    const [showModal, setShowModal] = useState(false);
    const [selectedId, setSelectedId] = useState(null);
    const itemsPerPage = 5;
    const [filterDate, setFilterDate] = useState("");
  const [showAvailabilityPanel, setShowAvailabilityPanel] = useState(false);
  const [availabilityList, setAvailabilityList] = useState([]);
  const [newSlot, setNewSlot] = useState({ date: "", tableSize: "", availableCount: "" });
  const [editIndex, setEditIndex] = useState(null);
  const [editedCount, setEditedCount] = useState("");

    const indexOfLastItem = currentPage * itemsPerPage;
    const indexOfFirstItem = indexOfLastItem - itemsPerPage;
    const currentReservations = filtered.slice(indexOfFirstItem, indexOfLastItem);
    const totalPages = Math.ceil(filtered.length / itemsPerPage);

    useEffect(() => {
      fetch("http://localhost:5000/api/reservations")
        .then((response) => response.json())
        .then((data) => {
          setReservations(data);
          setFiltered(data);
        })
        .catch((err) => console.error("Error:", err));
    }, []);

  const handleSearch = (e) => {
    const term = e.target.value.toLowerCase();
    setSearchTerm(term);

    const filteredList = reservations.filter((r) => {
      const matchesSearch =
        r.name.toLowerCase().includes(term) ||
        r.phone.includes(term) ||
        r.email?.toLowerCase().includes(term); 

      const matchesDate = filterDate ? r.date === filterDate : true;

      return matchesSearch && matchesDate;
    });

    setFiltered(filteredList);
  };

  useEffect(() => {
    const filteredList = reservations.filter((r) => {
      const matchesSearch =
        r.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        r.phone.includes(searchTerm) ||
        r.email?.toLowerCase().includes(searchTerm);

      const matchesDate = filterDate ? r.date === filterDate : true;

      return matchesSearch && matchesDate;
    });

    setFiltered(filteredList);
  }, [filterDate]);

    const handleDelete = async () => {
      try {
        const response = await fetch(`http://localhost:5000/api/reservations/${selectedId}`, {
          method: "DELETE",
        });
        if (response.ok) {
          const updated = reservations.filter((r) => r._id !== selectedId);
          setReservations(updated);
          setFiltered(updated);
        }
      } catch (error) {
        console.error("Delete error:", error);
      } finally {
        setShowModal(false);
        setSelectedId(null);
      }
    };

    const handleEdit = (index, currentCount) => {
    setEditIndex(index);
    setEditedCount(currentCount);
  };

  const handleSave = async (id) => {
    try {
      const res = await axios.put(`http://localhost:5000/api/table-slots/${id}`, {
        availableCount: editedCount,
      });

      console.log("Update response:", res.data); // 🔍

      toast.success("Slot updated successfully");
      setEditIndex(null);
      setEditedCount("");
      await fetchAvailability(); 
    } catch (error) {
      console.error("Error saving slot:", error.response?.data || error.message);
      toast.error("Failed to update slot");
    }
  };
    const handleStatusChange = async (id, newStatus) => {
      try {
        const response = await fetch(`http://localhost:5000/api/reservations/${id}/status`, {
          method: "PATCH",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ status: newStatus }),
        });

        if (response.ok) {
          const updated = reservations.map((r) =>
            r._id === id ? { ...r, status: newStatus } : r
          );
          setReservations(updated);
          setFiltered(updated);
        } else {
          console.error("Failed to update status");
        }
      } catch (err) {
        console.error("Error updating reservation status:", err);
      }
    };

    const askDeleteConfirmation = (id) => {
      setSelectedId(id);
      setShowModal(true);
    };
  const fetchAvailability = async () => {
    const res = await fetch("http://localhost:5000/api/table-availability");
    const data = await res.json();
    setAvailabilityList(data);
  };



  const handleAddSlot = async (e) => {
    e.preventDefault();
    const res = await fetch("http://localhost:5000/api/table-availability", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(newSlot),
    });

    if (res.ok) {
      fetchAvailability(); 
      setNewSlot({ date: "", tableSize: "", availableCount: "" });

      toast.success("Slot added successfully! "); 
    } else {
      toast.error("Failed to add slot ");
    }
  };


  const handleUpdateCount = async (id, newCount) => {
    await fetch(`http://localhost:5000/api/table-availability/${id}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ availableCount: newCount }),
    });
    fetchAvailability();
  };

  const handleDeleteSlot = async (id) => {
    await fetch(`http://localhost:5000/api/table-availability/${id}`, {
      method: "DELETE",
    });
    fetchAvailability();
  };

  useEffect(() => {
    fetchAvailability();
  }, []);


    return (
      <div className="admin-reservations-container">
        <h2 className="total-res">Total Reservations: {filtered.length}</h2>
  <button
    className="manage-table-btn"
    onClick={() => setShowAvailabilityPanel(true)}
  >
    Manage Table Slots
  </button>

  <div className="search-bar-container">
  <div className="search-input-wrapper">
    <FaSearch className="search-icon" />
    <input
      type="text"
      placeholder="Search by name, phone, email"
      value={searchTerm}
      onChange={handleSearch}
      className="search-input-with-icon"
    />
  </div>

    <input
      type="date"
      value={filterDate}
      onChange={(e) => setFilterDate(e.target.value)}
      className="date-input"
    />

    <button className="clear-btn" onClick={() => {
      setSearchTerm("");
      setFilterDate("");
      setFiltered(reservations);
    }}>
      Clear
    </button>
  </div>

{filtered.length === 0 ? (
  <div className="no-reservations-message" >
    <h3>
     No reservations at the moment.
    </h3>
  </div>
) : (
  <>
  <div className="reservation-table-wrapper">
    <table className="reservation-table">
      <colgroup>
        <col style={{ width: "13%" }} />
        <col style={{ width: "12%" }} />
        <col style={{ width: "20%" }} />
        <col style={{ width: "12%" }} />
        <col style={{ width: "11.5%" }} />
        <col style={{ width: "10%" }} />
        <col style={{ width: "15%" }} />
        <col style={{ width: "10%" }} />
      </colgroup>

      <thead>
        <tr>
          <th style={{ fontSize: "21px" }}>Name</th>
          <th style={{ fontSize: "21px" }}>Phone</th>
          <th style={{ fontSize: "21px" }}>Email</th>
          <th style={{ fontSize: "21px" }}>Date</th>
          <th style={{ fontSize: "21px" }}>Party Size</th>
          <th style={{ fontSize: "21px" }}>Time</th>
          <th style={{ fontSize: "21px" }}>Offer</th>

          <th style={{ fontSize: "21px" }}>Status</th>
          <th style={{ fontSize: "21px" }}>Action</th>
        </tr>
      </thead>
      <tbody>
        {currentReservations.map((r) => (
          <tr key={r._id}>
            <td style={{ fontSize: "17px" }}>{r.name}</td>
            <td style={{ fontSize: "17px" }}>{r.phone}</td>
            <td style={{ fontSize: "17px" }}>{r.email}</td>
            <td style={{ fontSize: "17px" }}>{r.date}</td>
            <td style={{ fontSize: "17px" }}>{r.guests}</td>
            <td style={{ fontSize: "17px" }}>{r.time}</td>
<td
  style={{
    fontSize: "17px",
    fontWeight: "lighter",
    color: r.offer && r.offer !== "No Offer" ? "#8e3333ff" : "#4d4d4dff",
  }}
>
  {r.offer || "No Offer"}
</td>

            <td style={{ fontSize: "17px" }}>
              <select
                value={r.status || "Pending"}
                onChange={(e) => handleStatusChange(r._id, e.target.value)}
              >
                <option value="Pending">Pending</option>
                <option value="Confirmed">Confirmed</option>
                <option value="Cancelled">Cancelled</option>
                <option value="No Show">No Show</option>
              </select>
            </td>
            <td>
              <button
                style={{
                  backgroundColor: "white",
                  border: "none",
                  cursor: "pointer",
                }}
                onClick={() => askDeleteConfirmation(r._id)}
              >
                <img
                  src={DeleteIcon}
                  alt="Delete"
                  style={{ width: "22px", height: "22px", objectFit: "contain" }}
                />
              </button>
            </td>
          </tr>
        ))}
      </tbody>
    </table>
</div>
    {/* Pagination */}
    <div className="pagination-wrapper">
      <button
        className="pagination-btn"
        disabled={currentPage === 1}
        onClick={() => setCurrentPage((prev) => Math.max(prev - 1, 1))}
        style={{ backgroundColor: currentPage === 1 ? "#d87d7d" : "#a00" }}
      >
        Prev
      </button>
      <span className="pagination-info">
        {currentPage} out of {totalPages}
      </span>
      <button
        className="pagination-btn"
        disabled={currentPage === totalPages}
        onClick={() => setCurrentPage((prev) => Math.min(prev + 1, totalPages))}
        style={{ backgroundColor: currentPage === totalPages ? "#d87d7d" : "#a00" }}
      >
        Next
      </button>
    </div>
  </>
)}
        {showModal && (
          <div
            style={{
              position: "fixed",
              top: 0,
              left: 0,
              width: "100vw",
              height: "100vh",
              backgroundColor: "rgba(0,0,0,0.5)",
              display: "flex",
              justifyContent: "center",
              alignItems: "center",
              zIndex: 999,
            }}
          >
            <div
              style={{
                backgroundColor: "white",
                padding: "24px",
                borderRadius: "10px",
                boxShadow: "0 0 15px rgba(0,0,0,0.2)",
                textAlign: "center",
                maxWidth: "400px",
                width: "90%",
              }}
            >
              <p style={{ fontSize: "22px", marginBottom: "30px" ,marginTop:"10px",color:"black"}}>
                Are you sure you want to delete this reservation?
              </p>
              <div>
                <button
                  onClick={handleDelete}
                  style={{
                    padding: "8px 21px",
                    backgroundColor: " #a51f1f",
                    color: "white",
                    border: "none",
                    borderRadius: "6px",
                    marginRight: "40px",
                    cursor: "pointer",
                  }}
                >
                  Yes
                </button>
                <button
                  onClick={() => setShowModal(false)}
                  style={{
                    padding: "10px 21px",
                    backgroundColor: "#ceccccff",
                    color: "#333",
                    border: "none",
                    borderRadius: "6px",
                    cursor: "pointer",
                  }}
                >
                  No
                </button>
              </div>
            </div>
          </div>
        )}
        {showAvailabilityPanel && (
    <div className="availability-panel-overlay">
      <div className="availability-panel">
        <button
    onClick={() => setShowAvailabilityPanel(false)}
    style={{
      position: "absolute",
      top: "10px",
      right: "14px",
      background: "transparent",
      border: "none",
      fontSize: "22px",
      fontWeight: "bold",
      color: "#555",
      cursor: "pointer"
    }}
  >
    ×
  </button>

        <h2 className="slots-heading">Manage Table Slots</h2>

        {/* Add New Slot Form */}
        <form
          onSubmit={handleAddSlot}
          style={{ display: "flex", gap: "10px", marginBottom: "20px" }}
        >
          <input
            type="date"
            required
            value={newSlot.date}
            onChange={(e) => setNewSlot({ ...newSlot, date: e.target.value })}
          />
          <input
            type="number"
            placeholder="Table Size"
            required
            value={newSlot.tableSize}
            onChange={(e) => setNewSlot({ ...newSlot, tableSize: e.target.value })}
          />
          <input
            type="number"
            placeholder="Available Count"
            required
            value={newSlot.availableCount}
            onChange={(e) => setNewSlot({ ...newSlot, availableCount: e.target.value })}
          />
          <button className="slot-add" type="submit">Add</button>
        </form>

        <table className="availability-table">
          <thead>
            <tr>
              <th style={{fontFamily:"serif",fontWeight:"lighter",fontSize:"17px"}}>Date</th>
              <th style={{fontFamily:"serif",fontWeight:"lighter",fontSize:"17px"}}>Table Size</th>
              <th style={{fontFamily:"serif",fontWeight:"lighter",fontSize:"17px"}}>Available Count</th>
              <th style={{fontFamily:"serif",fontWeight:"lighter",fontSize:"17px"}}>Action</th>
            </tr>
          </thead>
  <tbody>
    {availabilityList.map((slot, index) => (
      <tr key={slot._id}>
        <td>{slot.date}</td>
        <td>{slot.tableSize}</td>
        <td>
          {editIndex === index ? (
            <input
              type="number"
              value={editedCount}
              onChange={(e) => setEditedCount(e.target.value)}
            />
          ) : (
            slot.availableCount
          )}
        </td>
  <td>
    {editIndex === index ? (
      <button className="slot-save"
        onClick={() => handleSave(slot._id)}
        
      >
        Save
      </button>
    ) : (
      <>
        <button className="slot-edit"
          onClick={() => {
            setEditIndex(index);
            setEditedCount(slot.availableCount);
          }}
        
        >
          Edit
        </button>
        <button className="slot-delete"
          onClick={() => handleDeleteSlot(slot._id)}
        >
          Delete
        </button>
      </>
    )}
  </td>
      </tr>
    ))}
  </tbody>
        </table>

        <button
          className="close-panel-btn"
          onClick={() => setShowAvailabilityPanel(false)}
        >
          Close
        </button>
      </div>
    </div>
  )}

      </div>
    );
  };

  export default AdminReservations;
