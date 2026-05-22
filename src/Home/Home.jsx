// src/Pages/Home.jsx

import React from "react";
<<<<<<< HEAD

import HeroSection  from "../pages/HomePage";
import TestimonialSection from "../components/TestimonialSection";
=======
import NewsletterSection from "../components/NewsletterSection";

import HeroSection  from "../pages/HomePage";
import TestimonialSection from "../components/TestimonialSection";
import ContactMethods from "../components/Contact/ContactMethods";

>>>>>>> a69a8d52ec3859a667f2e97e54c066d318036fea

import Welcome  from "../pages/Welcome";
import Offer from "../components/Offer";
import Aboutus from "../components/Aboutus";
<<<<<<< HEAD

=======
import SpecialMenu from '../components/SpecialMenu';
import MainMenu from '../components/MainMenu';
import Booking from '../components/Booking';
>>>>>>> a69a8d52ec3859a667f2e97e54c066d318036fea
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
<<<<<<< HEAD
      <TestimonialSection/>
      
    
   
=======
      <SpecialMenu />
      <MainMenu />
      <TestimonialSection/>
      <Booking />
    <ContactMethods />
    <NewsletterSection />
>>>>>>> a69a8d52ec3859a667f2e97e54c066d318036fea
    </div>
  );
};

export default Home;
