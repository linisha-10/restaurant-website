import React from "react";

import Herosection from "./Herosection/Herosection";
import FeaturedDishes from "./FeaturedDishes/FeaturedDishes";
import Testimonial from "./Testimonial/Testimonial";
import SpecialOffers from "./SpecialOffers/SpecialOffers";
import ContactUs from "./ContactUs/ContactUs";
import Footer from "./Footer/Footer";

const HomePage = () => {
  return (
    <>
      <div className="main-wrapper">
      <Herosection />
      <FeaturedDishes />
      <Testimonial />
      <SpecialOffers />
      <ContactUs />
      <Footer />
      </div>
    </>
  );
};

export default HomePage;
