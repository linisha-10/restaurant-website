# 🍽️ Restaurant Online Ordering & Management System

A full-stack restaurant web application that provides customers with a convenient online dining experience while enabling administrators to manage restaurant operations through a centralized dashboard.

Customers can explore food menus, place orders online, reserve tables, and browse the restaurant gallery. Administrators can manage menus, orders, reservations, employees, attendance, and monitor sales performance.

Built with the **MERN stack** (MongoDB, Express.js, React, Node.js).

---

## ✨ Features

### Customer side
- **Menu** with search and category filters
- **Online ordering** with a shopping cart and order confirmation
- **Table reservations** online, including Brunch, Group Dining and Happy Hour bookings
- **Gallery** showing the restaurant interior and staff
- **Contact page** with operating hours and an enquiry form

### Admin side
- Secure **admin login and signup** (JWT authentication)
- **Sales dashboard** with a summary of orders and revenue
- **Menu management**: add, edit and delete dishes, with image upload
- **Order management**: view and track customer orders
- **Reservation management**: view bookings and table availability
- **Staff management** and **employee attendance** tracking
- **Settings** with password reset

---

## 🛠️ Tech Stack

| Part | Technologies |
|------|--------------|
| Frontend | React.js, Vite, CSS, Axios |
| Backend | Node.js, Express.js |
| Database | MongoDB (Mongoose) |
| Authentication | JWT (JSON Web Tokens) |
| Other | Nodemailer (emails), Multer (image uploads) |

---

## 📸 Screenshots

### Home Page
![Home Page](screenshots/home.png)

### Menu
![Menu](screenshots/menu.png)

### Cart
![Cart](screenshots/cart.png)

### Reservation
![Reservation](screenshots/reservation.png)

### Gallery
![Gallery](screenshots/gallery.png)

### Admin Dashboard
![Admin Dashboard](screenshots/admin-dashboard.png)

---

## 📁 Project Structure

```
restaurant/
├── client/          # React + Vite frontend
│   └── src/
│       ├── components/
│       ├── pages/
│       └── context/
└── server/          # Node + Express backend
    ├── controllers/
    ├── middleware/
    ├── models/
    ├── routes/
    └── server.js
```

---

## 🚀 Getting Started

### Prerequisites
- Node.js (v18 or higher)
- MongoDB (local installation or MongoDB Atlas)

### 1. Clone the repository
```bash
git clone https://github.com/linisha-10/restaurant-website.git
cd restaurant-website
```

### 2. Set up the server
```bash
cd server
npm install
```

Create a `.env` file inside the `server` folder:
```
PORT=5000
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_secret_key
EMAIL_USER=your_email_address
EMAIL_PASS=your_email_app_password
```

Start the server:
```bash
node server.js
```
The server runs on `http://localhost:5000`.

### 3. Set up the client
Open a new terminal:
```bash
cd client
npm install
npm run dev
```
The website opens at `http://localhost:5173`.

---

## 👩‍💻 Author

**Linisha A**
- GitHub: [@linisha-10](https://github.com/linisha-10)
- LinkedIn: [linisha10](https://www.linkedin.com/in/linisha10/)
