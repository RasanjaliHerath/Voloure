// LogoTopLeft.jsx
import React from "react";
import logo from "../assets/Voluredi/logo.webp";// Update with your logo path

const LogoTopLeft = () => {
  return (
   <img
  src={logo}
  alt="Voluré Logo"
  className="w-48 h-20 md:w-56 md:h-28 object-cover object-center rounded-lg fixed top-0 left-4 z-50"
  style={{
    objectPosition: "center 45%",
    filter: "drop-shadow(0 2px 6px rgba(0,0,0,0.15))",
  }}
  onClick={() => onNavigate("home")}
/>

  );
};

export default LogoTopLeft;
