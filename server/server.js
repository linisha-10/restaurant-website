require("dotenv").config();

const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
const socketIo = require('socket.io');
const http = require('http');
const app = express();

app.use((req, res, next) => {
  res.setHeader("Cache-Control", "no-store");
  next();
});

app.use(cors({ origin: "http://localhost:5173" }));
app.use(express.json()); 
const server = http.createServer(app);


const io = socketIo(server, {
  cors: {
    origin: 'http://localhost:5173', 
    methods: ['GET', 'POST'],
  },
});
const contactRoutes = require("./routes/contactRoutes");
const reservationRoutes = require("./routes/reservationRoutes");
const menuRoutesV2 = require("./routes/menuRoutesV2");
const staffRoutes = require("./routes/staffRoutes");
const adminRoutes = require("./routes/adminRoutes");
const orderRoutes = require("./routes/orders"); 
const Staff = require("./models/Staff");
const dashboardRoutes = require('./routes/dashboard');
const attendanceRoutes = require('./routes/attendance');
const tableRoutes = require("./routes/tableRoutes");

app.use("/api", contactRoutes); 
app.use("/api/reservations", reservationRoutes); 
app.use("/api/menu", menuRoutesV2); 
app.use("/api/staff", staffRoutes); 
app.use("/api/admin", adminRoutes);
app.use("/api/orders", orderRoutes); 
app.use('/api/dashboard', dashboardRoutes);
app.use('/api/attendance', attendanceRoutes);
app.use("/uploads", express.static("uploads"));
app.use("/api", reservationRoutes);
app.use("/api", adminRoutes); 
app.use("/api/table-availability", tableRoutes);
app.use("/api/table-slots", tableRoutes);

io.on('connection', (socket) => {
  console.log(' Client connected');

  const interval = setInterval(() => {
    socket.emit('dashboardUpdate');
  }, 10000);

  socket.on('disconnect', () => {
    console.log(' Client disconnected');
    clearInterval(interval);
  });
});



mongoose
  .connect(process.env.MONGO_URI, {
    useNewUrlParser: true,
    useUnifiedTopology: true,
  })
  .then(() => {
    console.log(" Connected to MongoDB");
    server.listen(5000, () => {
      console.log(" Server + Socket.IO running at http://localhost:5000");
    });
  })
