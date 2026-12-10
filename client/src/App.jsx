  import React from "react";
  import { BrowserRouter as Router, Routes, Route, useLocation } from "react-router-dom";
  import Navbar from "./components/home/Navbar/Navbar";
  import Home from "./components/home/HomePage";
  import MenuPage from "./components/menu/MenuPage";
  import Gallery from "./components/gallery/GallerySection";
  import ContactPage from "./components/contact/ContactPage/ContactPage";
  import ReservationPage from "./components/ReservationPage/ReserveHero";
  import AdminReservation from "./components/Reservations";
  import DashboardSummary from './components/DashboardSummary';
  import AdminLogin from "./components/admin/AdminLogin";
  import CartPage from "./pages/CartPage";
  import { ToastContainer } from "react-toastify";
  import "react-toastify/dist/ReactToastify.css";
  import OrderSuccess from "./pages/OrderSuccess";
  import Layout from "@/components/Layout";
  import Settings from "./components/Settings";
  import AdminOrders from "./components/AdminOrders";
  import AdminSignup from "./components/admin/AdminSignup";
  import OrdersPage from "./pages/OrderPage";
  import HappyHour from "./components/ReservationPage/HappyHour";
  import BrunchFiesta  from "./components/ReservationPage/BrunchFiesta";
  import GroupDining   from "./components/ReservationPage/GroupDining";


  const LayoutWrapper = ({ children }) => {
    const location = useLocation();

    const hideNavbarPaths = ["/admin", "/admin/login", "/admin/dashboard", "/order-success"];

    const shouldHideNavbar = hideNavbarPaths.some(path =>
      location.pathname.startsWith(path)
    );

    return (
      <>
        {!shouldHideNavbar && <Navbar />}
        {children}
        <ToastContainer />
      </>
    );
  };

  const AppRoutes = () => {
    return (
      <LayoutWrapper>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/menu" element={<MenuPage />} />
          <Route path="/gallery" element={<Gallery />} />
          <Route path="/contact" element={<ContactPage />} />
          <Route path="/reservation" element={<ReservationPage />} />
          <Route path="/admin" element={<AdminReservation />} />
          <Route path="/admin/dashboard" element={<DashboardSummary />} /> 
          <Route path="/admin/login" element={<AdminLogin />} />   
          <Route path="/cart" element={<CartPage />} />
          <Route path="/order-success" element={<OrderSuccess />} />
          <Route path="/admin/orders" element={<AdminOrders />} />
          <Route path="/admin/login" element={<AdminLogin />} />
          <Route path="/admin/signup" element={<AdminSignup />} />
          <Route path="/admin/settings" element={<Settings />} />
          <Route path="/orders" element={<OrdersPage />} />
          <Route path="/offers/happy-hour" element={<HappyHour />} />
          <Route path="/offers/brunch" element={<BrunchFiesta />} />
           <Route path="/offers/group-dining" element={<GroupDining />} />
      </Routes>
      </LayoutWrapper>
    );
  };

  const App = () => {
    return (
      <Router>
        <AppRoutes />
      </Router>
    );
  };

  export default App;
