import React from "react";
import "./MenuHeroSection.css";
import { FiSearch, FiX } from "react-icons/fi";
import SearchBar from "../SearchBar/SearchBar";
import ForkPng from "@/assets/fork.png";
import AppPng from "@/assets/app.png";
import ChefPng from "@/assets/chef.png";
import DessertPng from "@/assets/dessert.png";
import CoffeePng from "@/assets/coffee.png";

const MenuHeroSection = ({ 
  selectedCategory, 
  setSelectedCategory,
  searchTerm,
  setSearchTerm,
  isMobileSearchOpen,
  toggleSearch
}) => {
  
  const categories = [
    { label: "All Items", value: "all", icon: ForkPng },
    { label: "Appetizers", value: "appetizer", icon: AppPng },
    { label: "Main Course", value: "main course", icon: ChefPng },
    { label: "Desserts", value: "dessert", icon: DessertPng },
    { label: "Beverages", value: "beverage", icon: CoffeePng },
  ];

  return (
    <section className="menu-hero-wrapper">
      <div className="menu-hero-container">
        <div className="menu-title-row">
          <h1 className="menu-title">Our Menu</h1>
          <div className="search-icon-mobile" onClick={toggleSearch}>
            <FiSearch size={20} />
          </div>
        </div>
        <p className="menu-subtitle">
          Discover our carefully crafted dishes made with the finest ingredients and
          passion for culinary excellence.
        </p>

        <div className={`mobile-search-panel ${isMobileSearchOpen ? "open" : ""}`}>
          <div className="search-panel-header">
            <h3>Search</h3>
            <button className="close-search-btn" onClick={toggleSearch}>
              <FiX size={24} />
            </button>
          </div>
          
          <div className="input-wrapper">
            <FiSearch className="search-icon" />
            <input
              type="text"
              placeholder="Search menu items..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="inputs"
            />
          </div>
                  </div>

        <div className="category-scroll-container">
          <div className="menu-categories">
            {categories.map((cat) => (
              <button
                key={cat.value}
                className={`category-button ${
                  selectedCategory === cat.value ? "active" : ""
                }`}
                onClick={() => setSelectedCategory(cat.value)}
              >
                <img
                  src={cat.icon}
                  alt={cat.label}
                  className="category-icon"
                />
                <span className="category-label">{cat.label}</span>
              </button>
            ))}
          </div>
        </div>
      </div>

      {isMobileSearchOpen && (
        <div className="search-overlay" onClick={toggleSearch} />
      )}
    </section>
  );
};

export default MenuHeroSection;