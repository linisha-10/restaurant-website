import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import App from "./App.jsx";
import "./index.css";
import React from "react"; 

import { CartProvider } from "./context/CartContext";

createRoot(document.getElementById("root")).render(
   
<React.StrictMode>
    <CartProvider>
      <App />
      
    </CartProvider>
  </React.StrictMode>
  
);
