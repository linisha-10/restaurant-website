import React, { useState } from "react";
import MenuFilterSection from "./MenuFilterSection/MenuFilterSection";
import MenuCardsSection from "./MenuCardsSection/MenuCardsSection";
import SearchBar from "./SearchBar/SearchBar";
import "./FilterAndMenuSection.css";

const FilterAndMenuSection = ({
  searchTerm,
  setSearchTerm,
  priceRange,
  setPriceRange,
  dietaryPreferences,
  setDietaryPreferences,
  cuisineFilters,
  setCuisineFilters,
  dishes,
  clearAllFilters,
}) => {
  const [showMobileFilters, setShowMobileFilters] = useState(false);

  return (
    <div className="filter-and-cards-container">
      <div className="mobile-search-container">
        <SearchBar searchTerm={searchTerm} setSearchTerm={setSearchTerm} />
      </div>
      <button 
        className="mobile-filter-toggle"
        onClick={() => setShowMobileFilters(!showMobileFilters)}
      >
        {showMobileFilters ? 'Hide Filters' : 'Show Filters'}
      </button>
      <div className="left-panel">
        <SearchBar searchTerm={searchTerm} setSearchTerm={setSearchTerm} />
        <MenuFilterSection {...{ 
          priceRange, setPriceRange,
          dietaryPreferences, setDietaryPreferences,
          cuisineFilters, setCuisineFilters,
          clearAllFilters
        }} />
      </div>
      {showMobileFilters && (
        <div className="mobile-filter-panel">
          <MenuFilterSection {...{
            priceRange, setPriceRange,
            dietaryPreferences, setDietaryPreferences,
            cuisineFilters, setCuisineFilters,
            clearAllFilters
          }} />
        </div>
      )}
      <div className="right-panel">
        <MenuCardsSection dishes={dishes} />
      </div>
    </div>
  );
};

export default FilterAndMenuSection;