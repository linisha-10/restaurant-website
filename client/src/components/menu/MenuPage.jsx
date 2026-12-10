import React, { useEffect, useState } from "react";
import axios from "axios";
import MenuHeroSection from "./sections/MenuHeroSection/MenuHeroSection";
import FilterAndMenuSection from "./sections/FilterAndMenuSection";
import ReservationCard from "./ReservationCard";
import "./MenuPage.css";

const MenuPage = () => {
  const [dishes, setDishes] = useState([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("all");
  const [priceRange, setPriceRange] = useState(100);
  const [dietaryPreferences, setDietaryPreferences] = useState([]);
  const [cuisineFilters, setCuisineFilters] = useState([]);
  const [isMobileSearchOpen, setIsMobileSearchOpen] = useState(false);

  const toggleSearch = () => setIsMobileSearchOpen(!isMobileSearchOpen);

  useEffect(() => {
    axios
      .get("http://localhost:5000/api/menu")
      .then((res) => setDishes(res.data))
      .catch((err) => console.error("Error fetching menu:", err));
  }, []);

  const clearAllFilters = () => {
    setSearchTerm("");
    setSelectedCategory("all");
    setPriceRange(100);
    setDietaryPreferences([]);
    setCuisineFilters([]);
  };

  const filteredDishes = dishes.filter((dish) => {
    const matchesSearch =
      dish.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      dish.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
      dish.tags?.some((tag) => tag.toLowerCase().includes(searchTerm.toLowerCase()));

    const matchesCategory =
      selectedCategory === "all" ||
      dish.category?.toLowerCase() === selectedCategory.toLowerCase();

    const matchesPrice = dish.price <= priceRange;

    const matchesDiet =
      dietaryPreferences.length === 0 ||
      dietaryPreferences.some((pref) =>
        dish.tags?.map((t) => t.toLowerCase()).includes(pref.toLowerCase())
      );
    
    const matchesCuisine =
      cuisineFilters.length === 0 ||
      cuisineFilters.includes(dish.cuisine);

    return (
      matchesSearch &&
      matchesCategory &&
      matchesPrice &&
      matchesDiet &&
      matchesCuisine
    );
  });

  return (
    <div className="menu-page-wrapper">
      <MenuHeroSection
        selectedCategory={selectedCategory}
        setSelectedCategory={setSelectedCategory}
        searchTerm={searchTerm}
        setSearchTerm={setSearchTerm}
        isMobileSearchOpen={isMobileSearchOpen}
        toggleSearch={toggleSearch}
      />

      <main className="menu-page-layout">
        <FilterAndMenuSection
          searchTerm={searchTerm}
          setSearchTerm={setSearchTerm}
          priceRange={priceRange}
          setPriceRange={setPriceRange}
          dietaryPreferences={dietaryPreferences}
          setDietaryPreferences={setDietaryPreferences}
          cuisineFilters={cuisineFilters}
          setCuisineFilters={setCuisineFilters}
          dishes={filteredDishes}
          clearAllFilters={clearAllFilters}
        />
      </main>
      
      <ReservationCard />
    </div>
  );
};

export default MenuPage;