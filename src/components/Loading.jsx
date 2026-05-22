import { motion } from "framer-motion";
import { useEffect, useState } from "react";

export default function LoadingPage() {
  const [isLoading, setIsLoading] = useState(true);

  // Simulate loading completion after 3 seconds
  useEffect(() => {
    const timer = setTimeout(() => {
      setIsLoading(false);
    }, 3000); // Adjust duration as needed

    return () => clearTimeout(timer);
  }, []);

  // Animation variants for the logo/text
  const logoVariants = {
    initial: { opacity: 0, scale: 0.8 },
    animate: {
      opacity: 1,
      scale: 1,
      transition: {
        duration: 1.5,
        ease: "easeInOut",
        repeat: Infinity,
        repeatType: "reverse",
      },
    },
    exit: { opacity: 0, transition: { duration: 0.5 } },
  };

  // Animation variants for the spinner
  const spinnerVariants = {
    animate: {
      rotate: 360,
      transition: {
        duration: 1.5,
        ease: "linear",
        repeat: Infinity,
      },
    },
  };

  return (
    <motion.div
      className="fixed inset-0 flex items-center justify-center bg-gradient-to-br from-[#fdf6f6] to-[#f9ecec] z-50"
      initial={{ opacity: 1 }}
      animate={{ opacity: isLoading ? 1 : 0 }}
      transition={{ duration: 0.5 }}
      style={{ pointerEvents: isLoading ? "auto" : "none" }}
    >
      {/* Animated SVG Waves Background */}
      <svg
        className="absolute inset-0 w-full h-full opacity-10"
        viewBox="0 0 1440 320"
        preserveAspectRatio="none"
      >
        <motion.path
          fill="url(#waveGradient)"
          d="M0,160L48,176C96,192,192,224,288,224C384,224,480,192,576,165.3C672,139,768,117,864,122.7C960,128,1056,160,1152,176C1248,192,1344,192,1392,192L1440,192L1440,320L1392,320C1344,320,1248,320,1152,320C1056,320,960,320,864,320C768,320,672,320,576,320C480,320,384,320,288,320C192,320,96,320,48,320L0,320Z"
          initial={{ y: 50 }}
          animate={{ y: 0 }}
          transition={{ repeat: Infinity, repeatType: "reverse", duration: 10, ease: "easeInOut" }}
        />
        <defs>
          <linearGradient id="waveGradient" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#d4a5a5" />
            <stop offset="50%" stopColor="#c99e7a" />
            <stop offset="100%" stopColor="#d4a5a5" />
          </linearGradient>
        </defs>
      </svg>

      {/* Loading Content */}
      <div className="relative z-10 flex flex-col items-center space-y-6">
        {/* Voluré Logo/Text Animation */}
        <motion.h1
          className="font-['Playfair_Display'] text-6xl md:text-8xl text-[#c99e7a] tracking-wide"
          variants={logoVariants}
          initial="initial"
          animate="animate"
          exit="exit"
        >
          Voluré
        </motion.h1>

        {/* Elegant Spinner */}
        <motion.div
          className="w-12 h-12 border-2 border-t-[#d4a5a5] border-r-[#c99e7a] border-b-transparent border-l-transparent rounded-full"
          variants={spinnerVariants}
          animate="animate"
        />

        {/* Loading Text */}
        <p className="text-gray-700 text-lg font-light tracking-widest">
          Crafting Elegance...
        </p>
      </div>
    </motion.div>
  );
}