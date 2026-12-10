  import React, { useState } from "react";
  import "./GallerySection.css";

  import AllPng from "@/assets/all.png";
  import KnifePng from "@/assets/knife.png";
  import HousePng from "@/assets/house.png";
  import PeoplePng from "@/assets/people.png";
  import PhotoPng from "@/assets/photo.png";

  // Interior images
  import interior1 from "../../assets/gallery/interior1.png";
  import interior2 from "../../assets/gallery/interior2.png";
  import interior3 from "../../assets/gallery/interior3.png";
  import interior4 from "../../assets/gallery/interior1.png";
  import interior5 from "../../assets/gallery/interior2.png";
  import interior6 from "../../assets/gallery/interior3.png";
  import interior8 from "../../assets/gallery/interior8.jpg";
  import interior9 from "../../assets/gallery/interior9.jpg";
  import interior10 from "../../assets/gallery/interior10.jpg";
  import interior11 from "../../assets/gallery/interior11.jpg";
  import interior13 from "../../assets/gallery/interior13.jpg";

  // Food images
  import food1 from "../../assets/salmon.jpg";
  import food2 from "../../assets/risotto.jpg";
  import food3 from "../../assets/lava-cake.jpg";
  import food4 from "../../assets/pasta.jpg";
  import food5 from "../../assets/steak.png";
  import food6 from "../../assets/bruschetta.jpg";
  import food7 from "../../assets/pizza.jpg";
  import food8 from "../../assets/brownie.jpg";

  // Staff images
  import staff2 from "../../assets/gallery/staff2.jpg";
  import staff3 from "../../assets/gallery/staff3.jpg";
  import staff4 from "../../assets/gallery/staff4.jpg";
  import staff5 from "../../assets/gallery/staff5.jpg";
  import staff6 from "../../assets/gallery/staff6.jpg";
  import staff7 from "../../assets/gallery/staff7.jpg";
  import staff8 from "../../assets/gallery/staff8.jpg";
  import staff9 from "../../assets/gallery/staff9.jpg";
  import staff10 from "../../assets/gallery/staff10.jpg";
  import staff11 from "../../assets/gallery/staff11.jpg";
  import staff12 from "../../assets/gallery/staff12.jpg";
  import staff13 from "../../assets/gallery/staff13.jpg";
  import staff14 from "../../assets/gallery/staff14.jpg";
  import staff15 from "../../assets/gallery/staff15.jpg";
  import gallery1 from "../../assets/gallery1.jpg";

  const images = [
    // Staff
    { src: staff2, alt: "Staff 2", category: "staff",size:"medium" },
    { src: staff3, alt: "Staff 3", category: "staff" ,size:"medium"},
    { src: staff4, alt: "Staff 4", category: "staff" },
    { src: staff5, alt: "Staff 5", category: "staff"  },
    { src: staff6, alt: "Staff 6", category: "staff" ,size:"medium"},
    { src: staff7, alt: "Staff 7", category: "staff" ,size:"extra-tall" },
    { src: staff8, alt: "Staff 8", category: "staff",size:"extra-tall"  },
    { src: staff9, alt: "Staff 9", category: "staff",size:"extra-tall"  },
    { src: gallery1, alt: "Gallery Extra", size: "tall" },
    { src: staff10, alt: "Staff 10", category: "staff" },
  { src: staff11, alt: "Staff 11", category: "staff",size:"extra-tall"  },
  { src: staff12, alt: "Staff 12", category: "staff" },
  { src: staff13, alt: "Staff 13", category: "staff" },
  { src: staff14, alt: "Staff 14", category: "staff" },
  { src: staff15, alt: "Staff 15", category: "staff" },


  //extra food
  { src: "/images/alferdo.png", alt: "Alfredo Pasta", category: "food" ,size: "medium" },
  { src: "/images/Burger.png", alt: "Burger", category: "food" },
  { src: "/images/cannoli.png", alt: "Cannoli", category: "food",size: "medium"  },
  { src: "/images/cola.png", alt: "Cola Drink", category: "drink" },
  { src: "/images/creme.png", alt: "Crème Brûlée", category: "dessert" ,size: "medium" },
  { src: "/images/apple.png", alt: "Apple", category: "food" },
    { src: "/images/berry.png", alt: "Berry", category: "food" ,size: "medium" },
    { src: "/images/bruschetta.png", alt: "Bruschetta", category: "food" },
    { src: "/images/Burger.png", alt: "Burger", category: "food" ,size: "medium" },
    { src: "/images/caprese.png", alt: "Caprese", category: "food" },
    { src: "/images/chicken.png", alt: "Chicken", category: "food" ,size: "medium" },
    { src: "/images/coconut.png", alt: "Coconut", category: "food" },
    { src: "/images/cola.png", alt: "Cola", category: "food",size: "medium"  },
    { src: "/images/creme.png", alt: "Crème", category: "food" },
    { src: "/images/crepes.png", alt: "Crepes", category: "food" ,size: "medium" },
    { src: "/images/croque.png", alt: "Croque", category: "food" },
    { src: "/images/drink.png", alt: "Drink", category: "food" ,size: "medium" },
    { src: "/images/espresso.png", alt: "Espresso", category: "food" },
    { src: "/images/green.png", alt: "Green Salad", category: "food",size: "medium"  },
    { src: "/images/hotchocolate.png", alt: "Hot Chocolate", category: "food" },
    { src: "/images/itian.png", alt: "Titian Dish", category: "food" },
    { src: "/images/lava-cake.png", alt: "Lava Cake", category: "food" ,size: "medium" },
    { src: "/images/lemon.png", alt: "Lemon Tart", category: "food" },
    { src: "/images/lobster.png", alt: "Lobster", category: "food",size: "medium"  },
    { src: "/images/mac.png", alt: "Mac and Cheese", category: "food" },
    { src: "/images/mango.png", alt: "Mango Dessert", category: "food" },
    { src: "/images/milktea.png", alt: "Milk Tea", category: "food" ,size: "medium" },
    { src: "/images/pad.png", alt: "Pad Thai", category: "food" },
    { src: "/images/pizza.png", alt: "Pizza", category: "food",size: "medium"  },
    { src: "/images/profiteroles.png", alt: "Profiteroles", category: "food" },
    // Food
    { src: food1, alt: "Salmon Dish", category: "food" },
    { src: food2, alt: "Risotto", category: "food" },
    { src: food3, alt: "Lava Cake", category: "food" },
    { src: food4, alt: "Pasta", category: "food" },
    { src: food5, alt: "Steak", category: "food" },
    { src: food6, alt: "Bruschetta", category: "food" },
    { src: food7, alt: "Pizza", category: "food" },
    { src: food8, alt: "Brownie", category: "food" },

    // Interior
    { src: interior1, alt: "Interior 1", category: "interior", size: "extra-tall" },
    { src: interior2, alt: "Interior 2", category: "interior" },
    { src: interior3, alt: "Interior 3", category: "interior" },
    { src: interior4, alt: "Interior 4", category: "interior", size: "wide" },
    { src: interior5, alt: "Interior 5", category: "interior", size: "medium" },
    { src: interior6, alt: "Interior 6", category: "interior" },
    { src: interior8, alt: "Interior 8", category: "interior" ,size:"medium"},
    { src: interior9, alt: "Interior 9", category: "interior" ,size:"extra-tall"},
    { src: interior10, alt: "Interior 10", category: "interior" },
    { src: interior11, alt: "Interior 11", category: "interior" },
    { src: interior13, alt: "Interior 13", category: "interior",size:"extra-tall" },
    ];

  const categories = [
    { label: "All", value: "all", icon: AllPng },
    { label: "Food", value: "food", icon: KnifePng },
    { label: "Interior", value: "interior", icon: HousePng },
    { label: "Staff", value: "staff", icon: PeoplePng },
  ];

  const GallerySection = () => {
    const [activeCategory, setActiveCategory] = useState("all");

    const filteredImages =
      activeCategory === "all"
        ? images
        : images.filter((img) => img.category === activeCategory);

    return (
      <section className="gallery-page">
        <div className="gallery-hero">
          <h1>Photo Gallery</h1>
          <p>
            Discover the visual story of Velvet Spoon through our curated
            collection of dishes, ambiance, and memorable moments.
          </p>
        </div>

        <div className="category-buttons">
          {categories.map((cat) => (
            <button
              key={cat.value}
              className={`gallery-btn ${activeCategory === cat.value ? "active" : ""}`}
              onClick={() => setActiveCategory(cat.value)}
            >
              <img src={cat.icon} alt={cat.label} className="gallery-icon" />
              {cat.label}
            </button>
          ))}
        </div>

        <div className="photo-count">
          <img
            src={PhotoPng}
            alt="photos"
            style={{
              width: "35px",
              height: "35px",
              marginRight: "6px",
              verticalAlign: "middle",
            }}
          />
          {filteredImages.length} photos
        </div>

        <div className="masonry-grid">
          {filteredImages.map((img, index) => (
            <div className={`masonry-item ${img.size || ""}`} key={index}>
              <img src={img.src} alt={img.alt} />
            </div>
          ))}
        </div>
      </section>
    );
  };

  export default GallerySection;
