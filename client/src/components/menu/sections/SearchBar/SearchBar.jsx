import React, { useRef, useEffect } from "react";
import "./SearchBar.css";
import { FiSearch } from "react-icons/fi";

const SearchBar = ({ searchTerm, setSearchTerm, isMobileSearchOpen, toggleSearch }) => {
  const inputRef = useRef(null);

  useEffect(() => {
    if (isMobileSearchOpen && inputRef.current) {
      inputRef.current.focus();
    }
  }, [isMobileSearchOpen]);

  const handleKeyDown = (e) => {
    if (e.key === 'Enter') {
      toggleSearch(); 
    }
  };

  return (
    <>
      <div 
        className={`search-bar ${isMobileSearchOpen ? "show-mobile" : ""}`}
        onClick={(e) => e.stopPropagation()} 
      >
        <FiSearch className="search-bar__icon" />
        <input
          ref={inputRef}
          type="text"
          className="search-bar__input"
          placeholder="Search menu items..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          onKeyDown={handleKeyDown}
        />
      </div>

      {isMobileSearchOpen && (
        <div className="search-backdrop" onClick={toggleSearch}></div>
      )}
    </>
  );
};

export default SearchBar;