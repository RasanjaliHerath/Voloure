import React, { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import casualBg from "../assets/Hero/cadinig.webp";
import cafeBg from "../assets/Hero/cafe.webp";
import pizzaBg from "../assets/Hero/pizza.webp";

export default function FromOurMenu({ className = "" }) {
  const [fastFoodItems, setFastFoodItems] = useState([]);
  const [casualDiningItems, setCasualDiningItems] = useState([]);
  const [cafeBakeryItems, setCafeBakeryItems] = useState([]);
  const [showAllFast, setShowAllFast] = useState(false);
  const [showAllCasual, setShowAllCasual] = useState(false);
  const [showAllCafe, setShowAllCafe] = useState(false);

  const phoneNumber = "94771234567";
  const BASE_URL = "http://localhost/swigo/";
  const API_URL = "http://localhost/swigo/foods.php";

  // Fetch all categories
  useEffect(() => {
    const fetchData = async () => {
      try {
        const [fast, casual, cafe] = await Promise.all([
          fetch(`${API_URL}?section=fastFood`).then((r) => r.json()),
          fetch(`${API_URL}?section=casualDining`).then((r) => r.json()),
          fetch(`${API_URL}?section=cafes`).then((r) => r.json()),
        ]);
        setFastFoodItems(fast.items || []);
        setCasualDiningItems(casual.items || []);
        setCafeBakeryItems(cafe.items || []);
      } catch (err) {
        console.error("Error fetching menu data:", err);
      }
    };
    fetchData();
  }, []);

  const containerVariants = {
    hidden: {},
    show: { transition: { staggerChildren: 0.1 } },
  };

  const cardVariants = {
    hidden: { opacity: 0, y: 20 },
    show: { opacity: 1, y: 0, transition: { duration: 0.4, ease: "easeOut" } },
    exit: { opacity: 0, y: 20, transition: { duration: 0.3, ease: "easeIn" } },
  };

  const renderSection = (title, items, showAll, setShowAll, bgImage) => {
    const visibleItems = showAll ? items : items.slice(0, 4);

    return (
      <motion.section
        className="relative py-16 text-center overflow-visible mt-10 w-full"
        style={
          bgImage
            ? {
                backgroundImage: `url(${bgImage})`,
                backgroundSize: "cover",
                backgroundPosition: "center",
              }
            : {}
        }
      >
        {bgImage && <div className="absolute inset-0 bg-black/50 backdrop-blur-[1px] z-0" />}

        <div className="relative z-10 max-w-7xl mx-auto px-6">
          <div className="flex items-center justify-between mb-8">
            <h2 className={`text-3xl font-bold flex-1 ${bgImage ? "text-white drop-shadow-lg" : "text-gray-800"}`}>
              {title}
            </h2>

            {items.length > 4 && (
              <button
                onClick={() => setShowAll((prev) => !prev)}
                className="ml-4 rounded-md bg-gradient-to-r from-orange-500 to-red-500 px-4 py-2 text-sm font-semibold text-white shadow hover:opacity-90 transition"
              >
                {showAll ? "Show Less" : `View All (${items.length})`}
              </button>
            )}
          </div>

          <motion.div
            className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4"
            variants={containerVariants}
            initial="hidden"
            animate="show"
          >
            <AnimatePresence>
              {visibleItems.map((item) => {
                const message = `Hi, I want to order: ${item.title} for Rs. ${parseFloat(item.price).toFixed(2)}`;
                const whatsappLink = `https://wa.me/${phoneNumber}?text=${encodeURIComponent(message)}`;
                const hasOriginal = item.originalPrice && parseFloat(item.originalPrice) > 0;

                return (
                  <motion.article
                    key={item.id}
                    className="group overflow-hidden rounded-xl bg-white shadow-md transition-transform hover:scale-[1.02]"
                    variants={cardVariants}
                    initial="hidden"
                    animate="show"
                    exit="exit"
                    whileHover={{ scale: 1.03 }}
                  >
                    <div className="relative">
                      {item.offerLabel && (
                        <span className="absolute left-3 top-3 z-10 rounded-full bg-orange-600 px-3 py-1 text-xs font-semibold text-white shadow">
                          {item.offerLabel}
                        </span>
                      )}
                      <div className="aspect-[4/3] w-full overflow-hidden bg-neutral-100">
                        <img
                          src={
                            item.image
                              ? item.image.startsWith("http")
                                ? item.image
                                : `${BASE_URL}${item.image}`
                              : "/placeholder.png"
                          }
                          alt={item.title}
                          className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
                          loading="lazy"
                        />
                      </div>
                    </div>

                    <div className="p-4">
                      <div className="flex items-start justify-between gap-2">
                        <h3 className="line-clamp-2 font-semibold text-lg text-left">{item.title}</h3>
                        <div className="shrink-0 rounded-md bg-orange-100 px-2 py-1 text-base font-bold text-orange-600">
                          Rs. {parseFloat(item.price).toFixed(2)}
                        </div>
                      </div>

                      {hasOriginal ? (
                        <div className="mt-2 flex items-center justify-between text-sm">
                          <div className="flex items-center gap-2">
                            <span className="text-neutral-400 line-through">
                              Rs. {parseFloat(item.originalPrice).toFixed(2)}
                            </span>
                            <span className="text-red-500 font-semibold">
                              Save Rs. {(item.originalPrice - item.price).toFixed(2)}
                            </span>
                          </div>
                          <a
                            href={whatsappLink}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="rounded-md bg-gradient-to-r from-orange-500 to-red-500 px-3 py-1 text-sm font-semibold text-white shadow hover:opacity-90 transition"
                          >
                            Buy
                          </a>
                        </div>
                      ) : (
                        <div className="mt-3 flex justify-end">
                          <a
                            href={whatsappLink}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="rounded-md bg-gradient-to-r from-orange-500 to-red-500 px-3 py-1 text-sm font-semibold text-white shadow hover:opacity-90 transition"
                          >
                            Buy
                          </a>
                        </div>
                      )}
                    </div>
                  </motion.article>
                );
              })}
            </AnimatePresence>
          </motion.div>
        </div>
      </motion.section>
    );
  };

  return (
    <section className={`relative w-full ${className}`} aria-labelledby="menu">
      <motion.div
  className="text-center mb-10"
  initial={{ opacity: 0, y: 20 }}
  animate={{ opacity: 1, y: 0 }}
  transition={{ duration: 0.8, ease: "easeOut" }}
>
  <h1 className="text-4xl font-bold text-black">From Our Menu</h1>
  <p className="text-center text-gray-700 mt-4 max-w-2xl mx-auto">
    Swigo Supply V offers three delicious food varieties: <strong>Fast Food</strong>,{" "}
    <strong>Casual Dining</strong>, and <strong>Café & Bakery</strong> — something tasty for every craving.
  </p>
</motion.div>

      {renderSection("Fast Food", fastFoodItems, showAllFast, setShowAllFast, pizzaBg)}
      {renderSection("Casual Dining", casualDiningItems, showAllCasual, setShowAllCasual, casualBg)}
      {renderSection("Café & Bakery", cafeBakeryItems, showAllCafe, setShowAllCafe, cafeBg)}
    </section>
  );
}
