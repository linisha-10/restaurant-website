  import React, { useEffect, useState } from 'react';
  import './StaffList.css';
  import { FaEdit, FaTrash, FaSearch } from 'react-icons/fa';
  import editIcon from '../assets/write-message.png'; 
  import DeleteIcon from '../assets/delete.png'; 
  import { FiUserCheck, FiUserX, FiClock } from "react-icons/fi";

  const StaffList = () => {
    const [selectedDate, setSelectedDate] = useState(() => {
    return new Date().toISOString().split("T")[0]; 
  });
  const [attendanceStaffIds, setAttendanceStaffIds] = useState([]);

    const [staffList, setStaffList] = useState([]);
    const [showForm, setShowForm] = useState(false);
    const [searchTerm, setSearchTerm] = useState("");
    const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 7;
  const [summaryCounts, setSummaryCounts] = useState({
    Present: 0,
    Absent: 0,
    Leave: 0,
  });

    const [name, setName] = useState("");
    const [role, setRole] = useState("");
    const [contact, setContact] = useState("");
    const [email, setEmail] = useState("");
    const [status, setStatus] = useState("");
    const [confirmModal, setConfirmModal] = useState({ show: false, staffId: null });
    const [editId, setEditId] = useState(null);

    const resetForm = () => {
      setName("");
      setRole("");
      setContact("");
      setEmail("");
      setStatus("");
      setEditId(null); 
    };
    const handleSubmit = (e) => {
      e.preventDefault()
      const newStaff = { name, role, contact, email, status };

      if (editId) {
        fetch(`http://localhost:5000/api/staff/${editId}`, {
          method: "PUT",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(newStaff),
        })
          .then((res) => res.json())
          .then((updatedStaff) => {
            const updatedList = staffList.map((staff) =>
              staff._id === editId ? updatedStaff : staff
            );
            setStaffList(updatedList);
            setShowForm(false);
            resetForm();
          })
          .catch((err) => console.error("Edit error:", err));
      } else {
        fetch("http://localhost:5000/api/staff", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(newStaff),
        })
          .then((res) => res.json())
          .then((data) => {
            setStaffList((prev) => [...prev, data]);
            setShowForm(false);
            resetForm();
          })
          .catch((err) => console.error("Add error:", err));
      }
    };
    const handleDelete = (id) => {
      fetch(`http://localhost:5000/api/staff/${id}`, {
        method: "DELETE",
      })
        .then((res) => {
          if (res.ok) {
            setStaffList((prev) => prev.filter((s) => s._id !== id));
          }
        })
        .catch((err) => console.error("Delete failed:", err));
    };
  const [attendanceMap, setAttendanceMap] = useState({});

  useEffect(() => {
    fetch("http://localhost:5000/api/staff")
      .then((res) => res.json())
      .then((data) => {
        setStaffList(data);
        const initialAttendance = {};
        data.forEach((s) => {
          initialAttendance[s._id] = s.attendance || "Not Marked";
        });
        setAttendanceMap(initialAttendance);
      })
      .catch((err) => console.error("Failed to fetch staff:", err));
  }, []);

const handleAttendanceChange = (staffId, status) => {
  const todayDate = new Date().toISOString().split('T')[0];

  setAttendanceMap((prev) => {
    const updatedMap = { ...prev, [staffId]: status };

    let present = 0, absent = 0, leave = 0;
    Object.values(updatedMap).forEach((val) => {
      if (val === "Present") present++;
      else if (val === "Absent") absent++;
      else if (val === "Leave") leave++;
    });

    setSummaryCounts({ Present: present, Absent: absent, Leave: leave });
    return updatedMap;
  });

  fetch(`http://localhost:5000/api/attendance/mark`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      staffId,
      date: todayDate,
      status,
    }),
  })
    .then((res) => res.json())
    .then((response) => {
      console.log("Marked:", response);
    })
    .catch((err) => console.error("Attendance Error:", err));
};

  const filteredStaff = staffList.filter(
    (staff) =>
      staff.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      staff.role.toLowerCase().includes(searchTerm.toLowerCase()) ||
      staff.email.toLowerCase().includes(searchTerm.toLowerCase())
  );
  const indexOfLastItem = currentPage * itemsPerPage;
  const indexOfFirstItem = indexOfLastItem - itemsPerPage;
  const currentStaff = filteredStaff.slice(indexOfFirstItem, indexOfLastItem);
  const totalPages = Math.ceil(filteredStaff.length / itemsPerPage);
useEffect(() => {
  fetch(`http://localhost:5000/api/attendance?date=${selectedDate}`)
    .then((res) => res.json())
    .then((data) => {
      console.log("Fetched Attendance Data:", data);

      const map = {};
      let present = 0, absent = 0, leave = 0;

      data.forEach((entry) => {
        map[entry.staffId] = entry.status;
      });

      Object.values(map).forEach((status) => {
        if (status === "Present") present++;
        else if (status === "Absent") absent++;
        else if (status === "Leave") leave++;
      });

      setAttendanceMap(map);
      setSummaryCounts({ Present: present, Absent: absent, Leave: leave });
    })
    .catch((err) => console.error("Fetch Attendance Error:", err));
}, [selectedDate]);

useEffect(() => {
  let present = 0, absent = 0, leave = 0;

  staffList.forEach((staff) => {
    const status = attendanceMap[staff._id];
    if (status === "Present") present++;
    else if (status === "Absent") absent++;
    else if (status === "Leave") leave++;
  });

  setSummaryCounts({ Present: present, Absent: absent, Leave: leave });
}, [staffList, attendanceMap]);

    return (
      <div className="staff-container">
        <div className="staff-header">
          <h2 className="staff-heading"
          style={{fontSize:"35px",fontFamily:"serif",marginBottom:"10px"}}>Staff Management</h2>
          
          <button className="add-staff-btn" onClick={() => {
            resetForm();
            setShowForm(true);
          }}>
            + Add Staff
          </button>
        </div>
  <div className="attendance-summary-cards">
    <div className="summary-card present">
      <h4 style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
        <FiUserCheck style={{ color: 'brown', fontSize: '20px' }} />
        <span style={{ fontWeight: 'lighter', color:"black" }}>Present</span>
        <span style={{ fontWeight: 'lighter', color:"black" }}>{summaryCounts.Present}</span>
      </h4>
    </div>

    <div className="summary-card absent">
      <h4 style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
        <FiUserX style={{ color: 'brown', fontSize: '20px' }} />
        <span style={{ fontWeight: 'lighter', color:"black" }}>Absent</span>
        <span style={{ fontWeight: 'lighter', color:"black" }}>{summaryCounts.Absent}</span>
      </h4>
    </div>

    <div className="summary-card leave">
      <h4 style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
        <FiClock style={{ color: 'brown', fontSize: '20px' }} />
        <span style={{ fontWeight: 'lighter', color:"black" }}>Leave</span>
        <span style={{ fontWeight: 'lighter', color:"black" }}>{summaryCounts.Leave}</span>
      </h4>
    </div>
  </div>
  <div className="filter-bar">
    <div className="search-bar1">
      <FaSearch className="search-icon1" />
      <input
        type="text"
        placeholder="Search by name, role, email..."
        value={searchTerm}
        onChange={(e) => {
          setSearchTerm(e.target.value);
          setCurrentPage(1);
        }}
      />
    </div>

  <div className="date-filter-wrapper" >
      <input style={{border:"none",backgroundColor:" #fef5ee",height:"65px"}}
        type="date"
        value={selectedDate}
        onChange={(e) => setSelectedDate(e.target.value)}
        className="date-picker1"
      />
      {selectedDate && (
        <button className="clear-date-btn" onClick={() => setSelectedDate("")}>
          Clear
        </button>
      )}
    </div>
    </div>

{currentStaff.length === 0 ? (
  <div >
    <h3 className="no-staff-message">No staff records found</h3>
  </div>
) : (
   <div class="table-responsive-wrapper">
        <table className="staff-table">
          <thead>
            <tr>
              <th>Name</th>
              <th>Role</th>
              <th>Contact</th>
              <th>Email</th>
              <th>Status</th>
              <th>Attendance</th>

              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
  {currentStaff.map((staff) => (
              <tr key={staff._id}>
                <td>{staff.name}</td>
                <td>{staff.role}</td>
                <td>{staff.contact}</td>
                <td>{staff.email}</td>
                <td>
                  <span className={`status-badge ${staff.status === 'Active' ? 'active' : 'inactive'}`}>
                    {staff.status}
                  </span>
                </td>
                <td>
    <select
      value={attendanceMap[staff._id] || "Not Marked"}
      onChange={(e) => handleAttendanceChange(staff._id, e.target.value)}
    >
      <option value="Not Marked">Not Marked</option>
      <option value="Present">Present</option>
      <option value="Absent">Absent</option>
      <option value="Leave">Leave</option>
    </select>
  </td>

                <td>
                <button style={{backgroundColor:"white",border:"none",marginRight:"12px"}}
    onClick={() => {
      setEditId(staff._id);
      setName(staff.name);
      setRole(staff.role);
      setContact(staff.contact);
      setEmail(staff.email);
      setStatus(staff.status);
      setShowForm(true);
    }}
  >
    <img
      src={editIcon}
      alt="Edit"
      style={{
        width: "25px",
        height: "25px",
        objectFit: "contain",
      }}
    />
  </button>
                  <button  style={{backgroundColor:"white",border:"none"}}
                    onClick={() => setConfirmModal({ show: true, staffId: staff._id })}
                  >
      <img src={DeleteIcon}
      alt="Edit"
      style={{
        width: "22px",
        height: "22px",
        objectFit: "contain",
      }}
    />

                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
       </div>
)}
        {showForm && (
          <div className="form-backdrop" onClick={() => setShowForm(false)}>
            <div className="staff-form-popup" onClick={(e) => e.stopPropagation()}>
              <h3>{editId ? "Edit Staff" : "Add Staff"}</h3>
              <form onSubmit={handleSubmit}>
                <input type="text" placeholder="Name" value={name} onChange={(e) => setName(e.target.value)} required />
                <input type="text" placeholder="Role" value={role} onChange={(e) => setRole(e.target.value)} required />
                <input type="text" placeholder="Contact" value={contact} onChange={(e) => setContact(e.target.value)} required />
                <input type="email" placeholder="Email" value={email} onChange={(e) => setEmail(e.target.value)} required />
  <select value={status} onChange={(e) => setStatus(e.target.value)} required>
    <option value="">Select Status</option>
    <option value="Active">Active</option>
    <option value="Inactive">Inactive</option>
  </select>
                <div className="form-actions">
                  <button type="submit">Save</button>
                  <button type="button" onClick={() => setShowForm(false)}>Cancel</button>
                </div>
              </form>
            </div>
          </div>
        )}

        {confirmModal.show && (
          <div className="confirm-overlay">
            <div className="confirm-modal">
              <p>Are you sure you want to delete this staff?</p>
              <div className="modal-buttons">
                <button
                  className="yes-btn"
                  onClick={() => {
                    handleDelete(confirmModal.staffId);
                    setConfirmModal({ show: false, staffId: null });
                  }}
                >
                  Yes
                </button>
                <button
                  className="no-btn"
                  onClick={() => setConfirmModal({ show: false, staffId: null })}
                >
                  No
                </button>
              </div>
            </div>
          </div>
        )}
{currentStaff.length > 0 && (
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
  )}
      </div>
      
    );
  };

  export default StaffList;
