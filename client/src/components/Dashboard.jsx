      import React, { useEffect, useState } from "react";
      import "./dashboard.css";
      import {
        FiShoppingCart,
        FiUsers,
        FiDollarSign,
        FiBarChart2,
      } from "react-icons/fi";
      import {
        BarChart,
        Bar,
        XAxis,
        YAxis,
        CartesianGrid,
        Tooltip,
        ResponsiveContainer,
        Legend,
      } from "recharts";
      import io from "socket.io-client";
      import axios from "axios";


      const CustomTooltip = ({ active, payload, label }) => {
        if (active && payload && payload.length) {
          const orders = payload.find(p => p.dataKey === "orders")?.value || 0;
          const profit = payload.find(p => p.dataKey === "profit")?.value?.toFixed(2) || "0.00";
          const reservations = payload.find(p => p.dataKey === "reservations")?.value || 0;

          return (
            <div style={{
              backgroundColor: '#fff',
              padding: '10px 15px',
              border: '1px solid #ddd',
              borderRadius: '10px',
              boxShadow: '0 4px 8px rgba(0,0,0,0.1)',
              color: '#333',
              fontFamily: 'sans-serif',
              fontSize: '12px',
            }}>
              <strong>{label}</strong><br />
              <span style={{ color: '#f97316' ,fontSize:"21px",fontFamily:"sans-serif"}}>Orders: {orders}</span><br />
              <span style={{ color: '#dc2626',fontSize:"21px",fontFamily:"sans-serif" }}>Profit ($): {profit}</span><br />
              <span style={{ color: '#22c55e',fontSize:"21px",fontFamily:"sans-serif" }}>Reservations: {reservations}</span>
            </div>
          );
        }

        return null;
      };

      const Dashboard = () => {
        const [stats, setStats] = useState({
          totalOrders: 0,
          totalReservations: 0,
          totalRevenue: 0,
          totalProfit: 0,
          thisWeekOrders: 0,
      thisWeekRevenue: 0,
      thisWeekProfit: 0
        });

        const [graphData, setGraphData] = useState([]);

        useEffect(() => {
          const socket = io("http://localhost:5000");

          fetchStats();
          fetchGraphData();

          socket.on("dashboardUpdate", () => {
            fetchStats();
            fetchGraphData();
          });

          return () => 
              socket.disconnect();
          },
          
          []);

      const fetchStats = async () => {
        try {
          const res = await axios.get("http://localhost:5000/api/dashboard/stats");
          setStats(res.data);
        } catch (err) {
          console.error("Error fetching stats:", err);
        }
      };

      const fetchGraphData = async () => {
        try {
          const res = await axios.get("http://localhost:5000/api/dashboard/graph-data");
          setGraphData(res.data);
        } catch (err) {
          console.error("Error fetching graph data:", err);
        }
      };
        

        return (
    <div className="dashboard-container">
        <h2 className="dashboard-heading">Dashboard</h2>

        <div className="stats-grid">
          <div className="card1 order">
            <FiShoppingCart className="icon" />
            <div>
              <h3>Total Orders</h3>
              <p>{stats.totalOrders}</p>
              <small style={{ color: "#881f02ff", fontSize: "13px" }}>
                +{stats.thisWeekOrders} orders this week
              </small>
            </div>
          </div>

          <div className="card1 reservation">
            <FiUsers className="icon" />
            <div>
              <h3>Total Reservations</h3>
              <p>{stats.totalReservations}</p>
    <small style={{ color: "#0a3772d3", fontSize: "13px" }}>
      +{stats.thisWeekReservations} reservation this week</small>        </div>
          </div>

          <div className="card1 revenue">
            <FiDollarSign className="icon" />
            <div>
              <h3>Total Revenue</h3>
              <p>${Number(stats.totalRevenue).toFixed(2)}</p>
    <small  style={{ color: "#15b500ff", fontSize: "13px" }}>
      +${Number(stats.thisWeekRevenue).toFixed(2)} this week
    </small>
            </div>
          </div>

          <div className="card1 profit">
            <FiBarChart2 className="icon" />
            <div>
              <h3>Total Profit</h3>
              <p>${Number(stats.totalProfit).toFixed(2)}</p>
    <small style={{ color: "#dc2626", fontSize: "13px" }}>
      +${stats.thisWeekProfit ? Number(stats.thisWeekProfit).toFixed(2) : "0.00"} this week
    </small>
            </div>
          </div>
        </div>

        <div className="chart-section">
          <h3 className="chart-title">This Week Overview</h3>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart
              data={graphData}
              margin={{ top: 10, right: 30, left: 0, bottom: 0 }}
            >
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="day" />
     <YAxis domain={[0, (dataMax) => Math.max(dataMax * 1.2, 10)]} />
              <Tooltip content={<CustomTooltip />} />
              <Legend />
              <Bar dataKey="orders" fill="#e37729ff" name="Orders" />
              <Bar dataKey="reservations" fill="#30b043ff" name="Reservations" />
              <Bar dataKey="profit" fill="#870000ff" name="Profit ($)" />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>
    );
      }
    export default Dashboard;
