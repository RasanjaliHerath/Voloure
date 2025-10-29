import React from "react";
import { FaWhatsapp, FaFacebookF, FaInstagram, FaPinterestP } from "react-icons/fa";

const SocialIconsBar = ({ phoneNumber, fbUrl, instaUrl, pinterestUrl }) => {
  return (
    <div className="fixed right-2 top-1/2 -translate-y-1/2 z-50 flex flex-col items-center gap-4 p-2 rounded-l-md shadow-lg bg-transparent">
      {/* Facebook */}
      <a
        href={fbUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="text-blue-600 hover:text-blue-800 transition duration-300 text-xl"
        aria-label="Facebook"
      >
        <FaFacebookF />
      </a>

      {/* WhatsApp */}
      <a
        href={`https://wa.me/${phoneNumber}`}
        target="_blank"
        rel="noopener noreferrer"
        className="text-green-500 hover:text-green-700 transition duration-300 text-xl"
        aria-label="WhatsApp"
      >
        <FaWhatsapp />
      </a>

      {/* Instagram */}
      <a
        href={instaUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="text-pink-500 hover:text-pink-700 transition duration-300 text-xl"
        aria-label="Instagram"
      >
        <FaInstagram />
      </a>

      {/* Pinterest */}
      <a
        href={pinterestUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="text-red-600 hover:text-red-800 transition duration-300 text-xl"
        aria-label="Pinterest"
      >
        <FaPinterestP />
      </a>
    </div>
  );
};

export default SocialIconsBar;
