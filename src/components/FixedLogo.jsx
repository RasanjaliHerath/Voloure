// LogoTopLeft.jsx
import React from "react";
<<<<<<< HEAD
import logo from "../assets/Voluredi/logo.png";// Update with your logo path
=======
import logo from "../assets/Voluredi/logo.webp";// Update with your logo path
>>>>>>> a69a8d52ec3859a667f2e97e54c066d318036fea

const LogoTopLeft = () => {
  return (
   <img
  src={logo}
  alt="Voluré Logo"
<<<<<<< HEAD
  className="w-18 h-10 md:w-25 md:h-28 object-cover object-center rounded-lg fixed top-0 left-4 z-50"
=======
  className="w-48 h-20 md:w-56 md:h-28 object-cover object-center rounded-lg fixed top-0 left-4 z-50"
>>>>>>> a69a8d52ec3859a667f2e97e54c066d318036fea
  style={{
    objectPosition: "center 45%",
    filter: "drop-shadow(0 2px 6px rgba(0,0,0,0.15))",
  }}
  onClick={() => onNavigate("home")}
/>

  );
};

export default LogoTopLeft;
