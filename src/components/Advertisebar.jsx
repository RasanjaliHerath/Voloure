import React, { useState } from "react";
import { FaTimes, FaTruck } from "react-icons/fa";

const Advertisebar = () => {
  const [visible, setVisible] = useState(true);

  if (!visible) return null;

  return (
    <div className="w-full bg-red-600 text-yellow-300 relative z-[60] overflow-hidden h-10 flex items-center">
      {/* Scrolling Content Wrapper */}
      <div className="w-max flex animate-continuousMarquee whitespace-nowrap font-semibold">
        {/* Repeat message twice for seamless loop */}
   {Array.from({ length: 10 }).map((_, j) => (
  <span key={j} className="flex items-center gap-2">
    <FaTruck className="text-yellow-300 text-base md:text-xl scale-x-[-1]" />
    Free Delivery on all orders above Rs. 10,000! <span></span>
  </span>
))}


      </div>

      {/* Close Button */}
      <button
        onClick={() => setVisible(false)}
        className="text-yellow-300 hover:text-yellow-100 absolute right-2 top-1/2 -translate-y-1/2"
        aria-label="Close advertise bar"
      >
        <FaTimes size={16} className="sm:size-4 md:size-5" />
      </button>
    </div>
  );
};

export default Advertisebar;
