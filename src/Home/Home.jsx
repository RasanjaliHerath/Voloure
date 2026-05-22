// src/Pages/Home.jsx

import React from "react";

import HeroSection  from "../pages/HomePage";
import TestimonialSection from "../components/TestimonialSection";

import Welcome  from "../pages/Welcome";
import Offer from "../components/Offer";
import Aboutus from "../components/Aboutus";

import Categories from "../components/categories.jsx";
import ProductShowcase from "../components/ProductShowcase.jsx";
import { Cat } from "lucide-react";

const Home = () => {
  return (
    <div className="home-page">
      
      { <HeroSection /> }
        <Offer />
         <Aboutus />
      { <Welcome /> }
     <Categories />
      <ProductShowcase />
      <TestimonialSection/>
      
    
   
    </div>
  );
};

export default Home;
