import React, { useRef, useState } from "react";
import "./FeaturedDishes.css";
import { useCart } from "@/context/CartContext";
import { toast } from "react-toastify";

import { useNavigate } from "react-router-dom";
import salmon from "../../../assets/salmon.jpg";
import risotto from "../../../assets/risotto.jpg";
import lavaCake from "../../../assets/lava-cake.jpg";
import pasta from "../../../assets/pasta.jpg";
import steak from "../../../assets/steak.png";
import bruschetta from "../../../assets/bruschetta.jpg";
import pizza from "../../../assets/pizza.jpg";
import brownie from "../../../assets/brownie.jpg";
import arrowLeft from "../../../assets/arrow-left.png";
import arrowRight from "../../../assets/arrow-right.png";
import utensils from "../../../assets/utensils-crossed.png";

const CARD_WIDTH   = 330;   
const GAP          = 40;    
const STEP         = CARD_WIDTH + GAP;
const VISIBLE      = 3;     

const FeaturedDishes = () => {
  const viewportRef = useRef(null);   
  const [index, setIndex] = useState(0);
  const navigate  = useNavigate();
  const { addToCart } = useCart();
  const dishes = [
    {
      img: salmon,
      title: "Grilled Atlantic Salmon",
      price: "$28.99",
      desc: "Fresh Atlantic salmon grilled to perfection, served with roasted vegetables and lemon.",
      label: "Main Course",
      tags: ["Gluten‑Free", "Kids‑Friendly"],
    },
    {
      img: risotto,
      title: "Truffle Mushroom Risotto",
      price: "$24.99",
      desc: "Creamy Arborio rice with  mushrooms, oil, and aged Parmesan cheese.",
      label: "Main Course",
      tags: ["Vegetarian"],
    },
    {
      img: lavaCake,
      title: "Chocolate Lava Cake",
      price: "$12.99",
      desc: "Warm chocolate cake with molten centre, served with vanilla ice cream.",
      label: "Dessert",
      tags: ["Vegetarian"],
    },
    {
      img: pasta,
      title: "Italian Herb Pasta",
      price: "$19.99",
      desc: "Homemade pasta tossed in herbs and olive oil with grated parmesan.",
      label: "Main Course",
      tags: ["Vegetarian"],
    },
    {
      img: steak,
      title: "Chargrilled Steak",
      price: "$34.99",
      desc: "Juicy chargrilled steak served with pepper sauce and mashed potatoes.",
      label: "Main Course",
      tags: ["Gluten‑Free"],
    },
    {
      img: bruschetta,
      title: "Tomato Basil Bruschetta",
      price: "$10.99",
      desc: "Fresh tomatoes and basil on toasted bread drizzled with olive oil.",
      label: "Starter",
      tags: ["Vegetarian"],
    },
    {
      img: pizza,
      title: "Neapolitan Pizza",
      price: "$17.50",
      desc: "Wood-fired pizza with mozzarella, tomato sauce, and basil.",
      label: "Main Course",
      tags: ["Vegetarian"],
    },
    {
      img: brownie,
      title: "Brownie with icecream",
      price: "$14.50",
      desc: "Classic Italian chocolate with espresso-soaked ladyfingers and mascarpone cream.",
      label: "Dessert",
      tags: ["Vegetarian"],
    },
  ];


  const maxIndex = dishes.length - VISIBLE;

  const scrollToIndex = (newIndex) => {
    setIndex(newIndex);
    viewportRef.current?.scrollTo({
      left: newIndex * STEP,
      behavior: "smooth",
    });
  };

  const handlePrev = () => {
    if (index > 0) scrollToIndex(index - 1);
  };

  const handleNext = () => {
    if (index < maxIndex) scrollToIndex(index + 1);
  };

  return (
    <section className="featured">
      <h2 className="featured__title">Featured Dishes</h2>
      <p className="featured__subtitle">
        Discover our chef’s carefully curated selection of signature dishes,
        crafted with the finest ingredients and culinary expertise.
      </p>

      <div className="carousel">
        <button className="arrow arrow--left" onClick={handlePrev}>
          <img src={arrowLeft} alt="Previous" />
        </button>

        <div className="carousel__viewport" ref={viewportRef}>
          <div className="carousel__track">
            {dishes.map((dish, i) => (
              <article className="card" key={i}>
                <figure className="card__img">
                  <span className="label">{dish.label}</span>
                  <img src={dish.img} alt={dish.title} />
                </figure>
                <div className="card__body">
                  <header className="card__header">
                    <h4>{dish.title}</h4>
                    <span className="price">{dish.price}</span>
                  </header>
                  <p className="desc">{dish.desc}</p>
                  <div className="chips">
                    {dish.tags.map((t, j) => (
                      <span key={j}>{t}</span>
                    ))}
                  </div>
<button
  className="order"
  onClick={() => {
    addToCart({
      name: dish.title,
      image: dish.img,
      price: dish.price.replace("$", ""),
      description: dish.desc,
      tags: dish.tags,
    });
toast.success(" Added to cart!", {
  style: {
    fontSize:"20px",
    backgroundColor: "#ffffffff",
    color: "#361500",
    borderRadius: "12px",
    fontFamily: "serif",
    marginRight:"550px"
,    boxShadow: "0 4px 12px rgba(0, 0, 0, 0.5)",
  },
  progressStyle: {
    background: "#c62828",
  },
});
  }}
>
  Add to Order
</button>
                </div>
              </article>
            ))}
          </div>
        </div>

        <button className="arrow arrow--right" onClick={handleNext}>
          <img src={arrowRight} alt="Next" />
        </button>
      </div>

      <div className="dots">
        {Array.from({ length: maxIndex + 1 }).map((_, i) => (
          <span key={i} className={`dot ${i === index ? "active" : ""}`} />
        ))}
      </div>

      <button className="fullmenu" onClick={()=>navigate("/menu")}>
        <img src={utensils} alt="" /> View Full Menu
      </button>
    </section>
  );
};

export default FeaturedDishes;
