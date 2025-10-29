// src/Pages/Home.jsx

import React from "react";
import NewsletterSection from "../components/NewsletterSection";

import HeroSection  from "../pages/HomePage";
import TestimonialSection from "../components/TestimonialSection";
import ContactMethods from "../components/Contact/ContactMethods";


import Welcome  from "../pages/Welcome";
import Offer from "../components/Offer";
import Aboutus from "../components/Aboutus";
import SpecialMenu from '../components/SpecialMenu';
import MainMenu from '../components/MainMenu';
import Booking from '../components/Booking';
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
      <SpecialMenu />
      <MainMenu />
      <TestimonialSection/>
      <Booking />
    <ContactMethods />
    <NewsletterSection />
    </div>
  );
};

export default Home;
