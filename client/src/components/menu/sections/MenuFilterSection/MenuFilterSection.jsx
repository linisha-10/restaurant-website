import React, { useState } from "react";
import "./MenuFilterSection.css";

const MenuFilterSection = ({
  priceRange,
  setPriceRange,
  dietaryPreferences,
  setDietaryPreferences,
  cuisineFilters,
  setCuisineFilters,
  clearAllFilters,
}) => {
  const [isMobileFiltersOpen, setIsMobileFiltersOpen] = useState(false);

  const handleToggle = (value, stateArray, setState) => {
    setState((prev) =>
      prev.includes(value) ? prev.filter((v) => v !== value) : [...prev, value]
    );
  };

  const isAnyFilterActive =
    priceRange < 50 ||
    dietaryPreferences.length > 0 ||
    cuisineFilters.length > 0;

  return (
    <>
      <button 
        className="mobile-filter-toggle"
        onClick={() => setIsMobileFiltersOpen(!isMobileFiltersOpen)}
      >
        {isMobileFiltersOpen ? 'Hide Filters' : 'Show Filters'}
        {isAnyFilterActive && <span className="filter-badge">!</span>}
      </button>

      <div className={`menu-filter-panel ${isMobileFiltersOpen ? 'mobile-open' : ''}`}>
        <div className="filter-content">
          <h2>Filters</h2>
<div className="filter-block">
            <h4>Price Range</h4>
            <input
              type="range"
              min="0"
              max="100"
              value={priceRange}
              onChange={(e) => setPriceRange(Number(e.target.value))}
              style={{
                "--value": priceRange,
                "--min": 0,
                "--max": 100,
              }}
            />
            <div className="range-labels">
              <span>$0</span>
              <span>$50</span>
              <span>$50+</span>
            </div>
          </div>

          <div className="filter-block">
            <h4>Dietary Preferences</h4>
            {["Vegetarian", "Non-Vegetarian", "Gluten-Free", "Spicy"].map((item) => (
              <label key={item}>
                <input
                  type="checkbox"
                  checked={dietaryPreferences.includes(item)}
                  onChange={() =>
                    handleToggle(item, dietaryPreferences, setDietaryPreferences)
                  }
                />
                {item}
              </label>
            ))}
          </div>

          <div className="filter-block">
            <h4>Cuisine Type</h4>
            {["American", "Italian", "Mediterranean", "Thai", "French"].map((item) => (
              <label key={item}>
                <input
                  type="checkbox"
                  checked={cuisineFilters.includes(item)}
                  onChange={() => handleToggle(item, cuisineFilters, setCuisineFilters)}
                />
                {item}
              </label>
            ))}
          </div>

          {isAnyFilterActive && (
            <div className="clear-filters-wrapper">
              <button className="clear-filters-btn" onClick={clearAllFilters}>
                Clear All Filters
              </button>
            </div>
          )}
        </div>
      </div>
    </>
  );
};

export default MenuFilterSection;