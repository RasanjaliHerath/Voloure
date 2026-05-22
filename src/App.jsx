import { BrowserRouter, Route, Routes, useLocation } from "react-router-dom";
import Advertisebar from "./components/Advertisebar.jsx";
import { useState } from "react";
import BackgroundEffect from "./components/BackgroundEffect";
<<<<<<< HEAD
import AddService from "./Admin/AdminService";
import AdminProducts from "./Admin/AdminProducts";
import AdminGifts from "./Admin/AdminGifts";
=======
>>>>>>> a69a8d52ec3859a667f2e97e54c066d318036fea

import ContactFormAndMap from "./components/Contact/ContactFormAndMap.jsx";
import Header from "./components/Header.jsx";
import ScrollToTop from "./components/ScrollToTop.jsx";
import SocialIconsBar from "./components/SocialIconsBar.jsx";
import HomePage from "./Home/Home.jsx";

import About from "./pages/About.jsx";
import Accessibility from "./pages/Accessbility.jsx";
import CookieSettings from "./pages/CookieSetting.jsx";
import PrivacyPolicy from "./pages/Privacy.jsx";
import TermsOfService from "./pages/Terms.jsx";

import Back from "./components/Back.jsx";
import Footer from "./components/Footer.jsx";
import TestimonialSection from "./components/TestimonialSection.jsx";
import Contact from "./pages/contactpage.jsx";

import AdminLogin from "./Admin/AdminLogin";
import AdminSignup from "./Admin/AdminSignup";
<<<<<<< HEAD
import AdminDashboard from "./Admin/AdminDashboard.jsx";


=======
import AdminAuth from "./Admin/AdminAuth";



import Events from "./pages/Events.jsx";
import Booking from "./components/Booking.jsx";

>>>>>>> a69a8d52ec3859a667f2e97e54c066d318036fea
import Services from "./pages/Services.jsx";
import FixedLogo from "./components/FixedLogo";
import ShopPage from "./pages/shop.jsx";
import GroomingPage from "./components/GroomingPage.jsx";
import SpaBookingPage from "./components/SpaBookingPage.jsx";
<<<<<<< HEAD
import CosmeticRetailPage from "./components/CosmaticRetailPage.jsx";
import GiftSetPage from "./components/GiftSetPage.jsx";
=======
>>>>>>> a69a8d52ec3859a667f2e97e54c066d318036fea
import Categories from "./components/categories.jsx";
import ProdcutShowcase from "./components/ProductShowcase.jsx";

function AppContent() {
  const location = useLocation();
  const [token, setToken] = useState(localStorage.getItem("adminToken"));

  // Check if we are on an admin page
  const isAdminPage = location.pathname.startsWith("/admin");

  return (
    <>
      <ScrollToTop />

      {/* ✅ Show Header only if NOT on admin pages */}
      {!isAdminPage && <Header />}
      <FixedLogo />
      <Routes>
        
        <Route path="/" element={<HomePage />} />
        <Route path="/about" element={<About />} />
        <Route path="/testimonial" element={<TestimonialSection />} />
        <Route path="/services" element={<Services />} />
        <Route path="/shop" element={<ShopPage />} />
        <Route path="/grooming" element={<GroomingPage />} />
        <Route path="/spa" element={<SpaBookingPage />} />
<<<<<<< HEAD
        <Route path="/cosmetics" element={<CosmeticRetailPage />} />
        <Route path="/categories" element={<Categories />} />
        <Route path="/productshowcase" element={<ProdcutShowcase />} />
        <Route path="/gifts" element={<GiftSetPage />} />
        <Route path="/contact" element={<Contact />} />
=======
        <Route path="/categories" element={<Categories />} />
        <Route path="/productshowcase" element={<ProdcutShowcase />} />




        <Route path="/contact" element={<Contact />} />
        
        <Route path="/moments" element={<Events />} />
        <Route path="/booking" element={<Booking />} />
>>>>>>> a69a8d52ec3859a667f2e97e54c066d318036fea
        <Route path="/contactFormAndMap" element={<ContactFormAndMap />} />
        <Route path="/accessibility" element={<Accessibility />} />
        <Route path="/terms-of-service" element={<TermsOfService />} />
        <Route path="/privacy-policy" element={<PrivacyPolicy />} />
        <Route path="/cookie-settings" element={<CookieSettings />} />

        {/* ✅ Admin Routes */}
        <Route path="/admin/signin" element={<AdminLogin setToken={setToken} />} />
<<<<<<< HEAD
        <Route path="/admin/auth" element={<AdminLogin setToken={setToken} />} />
        <Route path="/admin/signup" element={<AdminSignup />} />
        <Route
          path="/admin/dashboard"
          element={token ? <AdminDashboard /> : <AdminLogin setToken={setToken} />}
        />
        <Route
          path="/admin/services"
          element={token ? <AddService /> : <AdminLogin setToken={setToken} />}
        />
        <Route
          path="/admin/shop"
          element={token ? <AdminProducts /> : <AdminLogin setToken={setToken} />}
        />
        <Route
          path="/admin/gifts"
          element={token ? <AdminGifts /> : <AdminLogin setToken={setToken} />}
=======
        <Route path="/admin/signup" element={<AdminSignup />} />
        <Route
          path="/admin/auth"
          element={token ? <AdminAuth /> : <AdminLogin setToken={setToken} />}
>>>>>>> a69a8d52ec3859a667f2e97e54c066d318036fea
        />
      </Routes>

      {/* ✅ Show Footer and Social Icons only if NOT on admin pages */}
      {!isAdminPage && (
        <>
          <SocialIconsBar
            phoneNumber="1234567890"
            fbUrl="https://facebook.com/yourpage"
            instaUrl="https://instagram.com/yourprofile"
            pinterestUrl="https://pinterest.com/yourprofile"
          />
          <Back />
          <Footer />
        </>
      )}
    </>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <AppContent />
    </BrowserRouter>
  );
}
