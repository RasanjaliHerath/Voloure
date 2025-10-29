import { motion, useAnimationControls } from "framer-motion";
import { ArrowRight ,Heart } from "lucide-react";
import aboutImg1 from "../assets/Voluredi/VoloureB3.webp"; // Replace with actual image paths
import aboutImg2 from "../assets/Voluredi/VoloureB4.webp"; // Placeholder for second image
import aboutImg3 from "../assets/Voluredi/Voloure.webp"; // Placeholder for third image
import { useRef, useEffect } from "react";

export default function AboutPreview() {
  const sectionRef = useRef(null);

  // Animation controls for images
  const imageControls = useAnimationControls();

  useEffect(() => {
    // Trigger instant snap-in for images on mount
    imageControls.start("visible");
  }, [imageControls]);

  // Snap-in variants for images
  const imageVariants = {
    hidden: { scale: 0, opacity: 0 },
    visible: {
      scale: 1,
      opacity: 1,
      transition: { duration: 0.3, ease: "easeOut" }, // Short duration for sudden effect
    },
  };

  return (
    <motion.section
      ref={sectionRef}
      className="relative py-36 px-8 overflow-hidden bg-gradient-to-br from-[#fdf6f6] to-[#f9ecec]"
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

      <div className="max-w-7xl mx-auto grid md:grid-cols-[1fr_1.2fr] gap-12 items-center relative z-10">
        {/* Left Side - Text Content */}
        <motion.div
          initial={{ opacity: 0, x: -100 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 1.5, ease: "easeOut" }}
          className="space-y-10"
        >
          {/* Tag + Heading */}
          <div className="space-y-4">
            <motion.span
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              className="inline-block uppercase tracking-[0.3em] text-xs font-bold bg-[#f5e6e8]/50 text-[#d4a5a5] px-5 py-2 rounded-xl shadow-sm"
            >
              Discover Voluré
            </motion.span>

            <motion.h2
              className="font-['Playfair_Display'] text-5xl md:text-6xl text-gray-900 leading-snug"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 1 }}
            >
              Where Elegance Meets{" "}
              <span className="text-[#c99e7a]">
                Innovation
              </span>
            </motion.h2>

            {/* Glowing Underline */}
            <motion.div
              initial={{ width: 0 }}
              animate={{ width: "50%" }}
              transition={{ duration: 1.2, ease: "easeOut" }}
              className="h-[2px] bg-gradient-to-r from-[#d4a5a5] to-[#c99e7a]"
            />
          </div>

          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1, duration: 1 }}
            className="text-gray-700 text-lg leading-loose font-light max-w-md"
          >
            Voluré embodies the pinnacle of contemporary luxury — fusing timeless artistry with groundbreaking innovation. Each piece is crafted to celebrate your individuality, blending scientific precision with sensual elegance for an unparalleled experience.
          </motion.p>

          {/* Magnetic Button */}
          <motion.a
            href="/about"
            className="inline-flex items-center gap-3 px-9 py-4 rounded-xl bg-gradient-to-r from-[#d4a5a5] to-[#c99e7a] text-white font-medium tracking-wider shadow-md relative overflow-hidden group"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            Explore Further
            <motion.span
              className="inline-block"
              initial={{ x: 0 }}
              whileHover={{ x: 5 }}
              transition={{ duration: 0.3 }}
            >
              <ArrowRight className="w-5 h-5" />
            </motion.span>
            <div className="absolute inset-0 bg-white/10 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
          </motion.a>
        </motion.div>

        {/* Right Side - Multiple Images with Snap-In Effect */}
        <motion.div
          className="relative grid grid-cols-3 gap-4 md:ml-24"
          initial="hidden"
          animate={imageControls}
        >
          {/* Image 1 */}
          <motion.div
            variants={imageVariants}
            className="relative aspect-[3/4] overflow-hidden rounded-3xl shadow-xl z-10"
            style={{ transform: "rotate(-5deg)" }}
          >
            <img
              src={aboutImg1}
              alt="Voluré Image 1"
              className="w-full h-full object-cover scale-105 hover:scale-110 transition-transform duration-[4s] ease-out"
            />
            <div className="absolute inset-0 bg-gradient-to-br from-transparent to-[#00000020]" />
          </motion.div>

          {/* Image 2 */}
          <motion.div
            variants={imageVariants}
            className="relative aspect-[3/4] overflow-hidden rounded-3xl shadow-xl mt-12"
            style={{ transform: "rotate(5deg)" }}
          >
            <img
              src={aboutImg2}
              alt="Voluré Image 2"
              className="w-full h-full object-cover scale-105 hover:scale-110 transition-transform duration-[4s] ease-out"
            />
            <div className="absolute inset-0 bg-gradient-to-br from-transparent to-[#00000020]" />
          </motion.div>

          {/* Image 3 */}
          <motion.div
            variants={imageVariants}
            className="relative aspect-[3/4] overflow-hidden rounded-3xl shadow-xl"
            style={{ transform: "rotate(0deg)" }}
          >
            <img
              src={aboutImg3}
              alt="Voluré Image 3"
              className="w-full h-full object-cover scale-105 hover:scale-110 transition-transform duration-[4s] ease-out"
            />
            <div className="absolute inset-0 bg-gradient-to-br from-transparent to-[#00000020]" />

            {/* Metallic Floating Label */}
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.6, duration: 0.8 }}
              className="absolute bottom-8 right-8 bg-gradient-to-r from-[#d4a5a5]/80 to-[#c99e7a]/80 backdrop-blur-md px-6 py-2 rounded-full shadow-lg z-20"
            >
              <p className="text-sm tracking-widest text-white font-medium">
                Eternal Elegance  
              </p>
            </motion.div>
          </motion.div>

          {/* Metallic Frame for Entire Image Grid */}
          <motion.div
            className="absolute inset-0 rounded-3xl bg-gradient-to-br from-[#d4a5a5]/20 to-[#c99e7a]/20 -m-4"
            animate={{
              boxShadow: [
                "0 0 15px rgba(201,158,122,0.3)",
                "0 0 40px rgba(201,158,122,0.6)",
                "0 0 15px rgba(201,158,122,0.3)",
              ],
            }}
            transition={{ repeat: Infinity, duration: 4 }}
          />
        </motion.div>
      </div>
    </motion.section>
  );
}