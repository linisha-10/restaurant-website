  import React, { useState } from "react";
  import "./MenuCardsSection.css";
  import EyePng from "@/assets/eye.png";
  import { FaSadTear } from "react-icons/fa";
  import { useNavigate } from "react-router-dom";
  import { useCart } from "@/context/CartContext";
  import { toast } from "react-toastify";


  const MenuCardsSection = ({ dishes }) => {
    const isEmpty = dishes.length === 0;
    const [selectedDish, setSelectedDish] = useState(null);
    const [isClosing, setIsClosing] = useState(false);
    const navigate = useNavigate();
    const { addToCart } = useCart();

    const handleCloseModal = () => {
      setIsClosing(true);
      setTimeout(() => {
        setSelectedDish(null);
        setIsClosing(false);
      }, 300); 
    };

    return (
      <>
        <div
          className="menu-cards-container"
          style={{
            display: "flex",
            flexWrap: "wrap",
            justifyContent: "flex-start",
            gap: "3rem",
            minHeight: "200px",
          }}
        >
          
          {isEmpty ? (
            <div className="no-dishes-wrapper">
              <div className="no-dishes-message">
                <FaSadTear className="no-dishes-icon" />
                <h3>No Dishes Found</h3>
                <p>Try adjusting your filters or search terms.</p>
              </div>
            </div>
          ) : (
            dishes.map((dish, index) => (
              <div
                key={index}
                className="menu-card"
                style={{
                    position: "relative",
                  borderLeft: "none",
                  boxShadow: "0px 4px 10px rgba(0, 0, 0, 0.1)",
                  borderRadius: "16px",
                  overflow: "hidden",
                  width: "300px",
                  background: "#fff",
                  transition: "transform 0.3s ease",
                }}
              >
  <div className="image-wrapper">
    {dish.image && <img src={dish.image} alt={dish.name} className="food-image" />}

  {dish.rating && !isNaN(parseFloat(dish.rating)) && (
    <div className="star-badge">
      ⭐ {parseFloat(dish.rating).toFixed(1)}
    </div>
  )}
  </div>
                <div className="card-content">
                  <div className="title-price">
                    <h3>{dish.name}</h3>
                    <span className="price">${dish.price.toFixed(2)}</span>
                  </div>
                  <p className="desc">{dish.description}</p>
                  <div className="tags-container">
                    {dish.tags?.map((tag, i) => (
                      <span
                        key={i}
                        className={`tag-badge ${tag.toLowerCase().replace(/\s/g, "-")}`}
                      >
                        {tag.charAt(0).toUpperCase() + tag.slice(1)}
                      </span>
                    ))}
                  </div>
                  <button className="details-btn" onClick={() => setSelectedDish(dish)}>
                    <img
                      src={EyePng}
                      alt="View"
                      className="eye-icon"
                      style={{ width: "20px", height: "20px" }}
                    />
                    View Details
                  </button>
                </div>
              </div>
            ))
          )}
        </div>

        {selectedDish && (
          <div
            className={`dish-modal-overlay ${isClosing ? "fade-out" : ""}`}
            onClick={handleCloseModal}
          >
            <div
              className={`dish-modal-content ${isClosing ? "zoom-out" : ""}`}
              onClick={(e) => e.stopPropagation()}
            >
              <button className="close-modal" onClick={handleCloseModal}>
                ×
              </button>
  {selectedDish.image && (
    <img
      src={selectedDish.image}
      alt={selectedDish.name}
      className="modal-image"
    />
  )}
              <h2 className="modal-title">{selectedDish.name}</h2>
              <p className="modal-price">${selectedDish.price}</p>
              <p className="modal-desc">{selectedDish.description}</p>

              {selectedDish.cuisine && (
                <div
                  className="modal-cuisine"
                  style={{
                    marginTop: "10px",
                    fontFamily: "serif",
                    fontSize: "17px",
                    display: "flex",
                    alignItems: "center",
                    gap: "6px",
                  }}
                >
                  <span
                    style={{ fontSize: "20px", fontWeight: "lighter", color: "black" }}
                  >
                    Cuisine:
                  </span>
                  <span
                    style={{ color: "#944415", fontWeight: "lighter", fontSize: "20px" }}
                  >
                    {selectedDish.cuisine}
                  </span>
                </div>
              )}
              <div className="modal-tags">
                {selectedDish.tags?.map((tag, i) => (
                  <span
                    key={i}
                    className={`tag-badge ${tag.toLowerCase().replace(/\s/g, "-")}`}
                  >
                    {tag.charAt(0).toUpperCase() + tag.slice(1)}
                  </span>
                ))}
                <br />
              </div>
  <button
    className="addtocard"
    onClick={() => {
      addToCart(selectedDish);
  toast.success(" Added to cart!", {
    style: {
      fontSize:"20px",
      backgroundColor: "#ffffffff",
      color: "#361500",
      borderRadius: "12px",
      fontFamily: "serif",
    boxShadow: "0 4px 12px rgba(0, 0, 0, 0.1)",
    },
    progressStyle: {
      background: "#c62828",
    },
  });
    }}
  >
    + ADD
  </button>      
      </div>
          </div>
        )}
      </>
    );
  };

  export default MenuCardsSection;
