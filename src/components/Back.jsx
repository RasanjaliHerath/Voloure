import { useEffect, useState } from "react";
import aromaImg from "../assets/voluredi/back.png"; // adjust path if needed

const BackToTop = () => {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const toggleVisibility = () => {
      setVisible(window.scrollY > 300);
    };
    window.addEventListener("scroll", toggleVisibility);
    return () => window.removeEventListener("scroll", toggleVisibility);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <>
      {visible && (
        <img
          src={aromaImg}
          alt="Scroll to top"
          onClick={scrollToTop}
          style={{
            position: "fixed",
            bottom: "20px",
            right: "20px",
            width: "50px",  // adjust size
            height: "50px", // adjust size
            cursor: "pointer",
            opacity: 0.8,
            zIndex: 1000,
          }}
          className="animate-steam-small" // optional: add small float animation
        />
      )}
      <style>{`
        @keyframes steamFloat {
          0% { transform: translateY(0px); }
          50% { transform: translateY(-8px); }
          100% { transform: translateY(0px); }
        }
        .animate-steam-small {
          animation: steamFloat 2s ease-in-out infinite;
        }
      `}</style>
    </>
  );
};

export default BackToTop;
