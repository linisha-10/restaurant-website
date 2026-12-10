  import React from "react";
  import "./CategoryButton.css";

  const CategoryButton = ({ label, icon, isActive, onClick }) => (
    <button
      className={`cat-btn ${isActive ? "active" : ""}`}
      onClick={onClick}
    >
      {typeof icon === "string" ? (
        <img
          src={icon}
          alt=""
          className="cat-icon"
          style={isActive ? { filter: "brightness(0) invert(1)" } : {}}
        />
      ) : (
        React.cloneElement(icon, {
          className: "cat-icon",
          color: isActive ? "#ffffff" : "#4d3b1c",
        })
      )}
      {label}
    </button>
  );

  export default CategoryButton;
