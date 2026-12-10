# Velvet Spoon - Restaurant Website & Admin Dashboard

Velvet Spoon is a full-featured restaurant management system that includes both a modern frontend website for customers and a secure admin dashboard for managing everything from menu to staff and reservations.

---

## Features

###  **Customer Side (Frontend)**
-  Home Page
-  View Menu Items
-  Add to Cart & Place Orders
-  View Order Summary
-  Contact Page with Map & Details
-  Gallery Page
-  Reservation page

###  **Admin Panel**
-  Dashboard Overview
-  Menu Management (Add/Edit/Delete Dishes)
-  Orders Management
-  Reservation Management (View/Update Table Availability by Date and Size) 
-  Staff Management (Add/Edit/Delete)
-  Settings Page (Profile, Change Password)

---

##  Tech Stack

- **Frontend:** React (with Vite)
- **Backend:** Node.js + Express
- **Database:** MongoDB
- **Authentication**: JWT

---

##  Authentication

-  Sign Up / Login for Admin access
- JWT-based secure login system


## Frontend setup 

- cd my-vite-app
- npm install
- npm run dev

## Required Frontend Packages
  npm install react
  npm install react-dom
  npm install react-router-dom
  npm install axios
  npm install react-icons

## Backend setup 

- cd backend
- npm install
- node server.js 

   ### Requirements
   - Node.js (v16+)
   - npm 

## Required Backend Packages
   npm install express
   npm install nodemailer
   npm install dotenv
   npm install cors
   npm install mongoose
   npm install body-parser
   npm install multer
   npm install bcrypt
   npm install jsonwebtoken


## MongoDB Setup
Update your .env file:

- MONGO_URI=mongodb://127.0.0.1:27017/restaurant


## Admin Signup & Login

1. Admin Signup 

- Visit the Admin Signup page in your browser or in the footer section AdminLogin:  
  `http://localhost:5173/admin/signup`

- Fill in the form with your **Name**, **Email**, and **Password**.

- Submit the form to create your admin account.

- Upon successful signup, you will be redirected to the Login page.


### 2. Admin Login

- Visit the Admin Login page:  
  `http://localhost:5173/admin/login`

- Enter your registered **Email** and **Password**.

- Click **Login** to access the Admin Dashboard.


###  Email Setup Guide

To enable contact form emails:

1. Use a Gmail account (e.g., `velvetspoon.restaurant@gmail.com`)

2. Enable **2-Step Verification**
3. Visit  [https://myaccount.google.com/apppasswords](https://myaccount.google.com/apppasswords)

4. Generate an **App Password**:
   - Select **Mail**
   - Choose **Windows Computer**

5. Create a `.env` file inside the backend folder:

```update in env
EMAIL_USER=velvetspoon.restaurant@gmail.com
EMAIL_PASS=your_16_character_app_password
EMAIL_RECEIVER=velvetspoon.restaurant@gmail.com
