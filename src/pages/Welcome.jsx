import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { Sparkles, Heart, Crown, Zap } from "lucide-react";

// Import your images
import img1 from "../assets/Voluredi/Voloure.webp";
import img2 from "../assets/Voluredi/Voloure1.webp";
import img3 from "../assets/Voluredi/Voloure2.webp";
import img4 from "../assets/Voluredi/Voloure3.webp";
import img5 from "../assets/Voluredi/Voloure4.webp";
import img6 from "../assets/Voluredi/Voloure5.webp";
import img7 from "../assets/Voluredi/Volure6.webp";
import img8 from "../assets/Voluredi/Voloure7.webp";
import img9 from "../assets/Voluredi/VoloureB.webp";
import img10 from "../assets/Voluredi/VoloureB1.webp";
import img11 from "../assets/Voluredi/VoloureB2.webp";
import img12 from "../assets/Voluredi/VoloureB3.webp";
import img13 from "../assets/Voluredi/VoloureB4.webp";

const carouselImages = [
  img1, img2, img3, img4, img5, img6, img7, img8, img9, img10, img11, img12, img13
];

const features = [
  { icon: Sparkles, title: "Glow Enhancement", description: "Reveal your natural radiance" },
  { icon: Heart, title: "Self-Love Rituals", description: "Nurture your inner beauty" },
  { icon: Crown, title: "Premium Quality", description: "Only the finest ingredients" },
  { icon: Zap, title: "Instant Results", description: "Visible transformation" },
];

export default function Experience() {
  const [currentIndex, setCurrentIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % carouselImages.length);
    }, 4000); // change image every 4 seconds
    return () => clearInterval(interval);
  }, []);

  return (
    <section id="experience" className="py-24 px-6 overflow-hidden bg-white">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">

          {/* Left Side - Image Carousel */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="relative rounded-3xl overflow-hidden aspect-[3/4]"
          >
            {carouselImages.map((img, index) => (
              <motion.img
                key={index}
                src={img}
                alt={`Voluré Experience ${index + 1}`}
                initial={{ opacity: 0 }}
                animate={{ opacity: index === currentIndex ? 1 : 0 }}
                transition={{ duration: 1 }}
                className="absolute w-full h-full object-cover rounded-3xl"
              />
            ))}

            {/* Decorative Gradient Overlay */}
            <div className="absolute inset-0 bg-gradient-to-t from-[#d4a5a5]/20 to-transparent" />

            {/* Glowing Border Animation */}
            <motion.div
              animate={{
                boxShadow: [
                  "0 0 20px rgba(212, 165, 165, 0.3)",
                  "0 0 40px rgba(212, 165, 165, 0.6)",
                  "0 0 20px rgba(212, 165, 165, 0.3)",
                ],
              }}
              transition={{ repeat: Infinity, duration: 3 }}
              className="absolute inset-0 rounded-3xl"
            />

            {/* Floating Badge */}
            <motion.div
              initial={{ opacity: 0, scale: 0 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.5, type: "spring" }}
              className="absolute -bottom-6 -right-6 bg-white rounded-full p-8 shadow-2xl"
            >
              <div className="text-center">
                <p className="font-['Playfair_Display'] text-4xl mb-1" style={{ color: "#d4a5a5" }}>
                  10K+
                </p>
                <p className="text-sm text-gray-600">Happy Clients</p>
              </div>
            </motion.div>
          </motion.div>

          {/* Right Side - Content */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="space-y-8"
          >
            <div>
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className="inline-flex items-center gap-2 px-4 py-2 bg-[#f5e6e8] rounded-full mb-6"
              >
                <Sparkles className="w-4 h-4" style={{ color: "#d4a5a5" }} />
                <span className="text-sm" style={{ color: "#d4a5a5" }}>
                  The Voluré Difference
                </span>
              </motion.div>

              <h2 className="font-['Playfair_Display'] text-4xl md:text-6xl mb-6">
                The Art of Self-Care
              </h2>

              <p className="text-lg text-gray-600 mb-8 leading-relaxed">
                At Voluré, we believe beauty is more than skin deep. It's a
                celebration of confidence, self-love, and timeless elegance.
                Every product is crafted with intention, designed to elevate
                your daily ritual into a moment of pure luxury.
              </p>

              <p className="text-lg text-gray-600 mb-8 leading-relaxed italic font-['Cormorant_Garamond']">
                "Beauty begins the moment you decide to be yourself."
              </p>
            </div>

            {/* Features Grid */}
            <div className="grid grid-cols-2 gap-6">
              {features.map((feature, index) => {
                const Icon = feature.icon;
                return (
                  <motion.div
                    key={feature.title}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.2 + index * 0.1 }}
                    whileHover={{ scale: 1.05 }}
                    className="p-6 rounded-2xl bg-gradient-to-br from-[#f5e6e8] to-white shadow-sm hover:shadow-lg transition-all duration-300 cursor-pointer"
                  >
                    <Icon className="w-8 h-8 mb-3" style={{ color: "#d4a5a5" }} />
                    <h4 className="font-['Playfair_Display'] text-lg mb-2">{feature.title}</h4>
                    <p className="text-sm text-gray-600">{feature.description}</p>
                  </motion.div>
                );
              })}
            </div>

            {/* Shimmer Line */}
            <motion.div
              initial={{ scaleX: 0 }}
              whileInView={{ scaleX: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.8, duration: 1 }}
              className="h-1 bg-gradient-to-r from-transparent via-[#d4a5a5] to-transparent origin-left"
            />
          </motion.div>
        </div>
      </div>
    </section>
  );
}
