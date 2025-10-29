import React, { useEffect, useState } from "react";
import { motion } from "framer-motion";

export default function SpecialMenu({ className = "" }) {
  const [specialMenu, setSpecialMenu] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showAll, setShowAll] = useState(false);

  const phoneNumber = "94771234567";
  const initialVisible = 4;
  const BASE_URL = "http://localhost/swigo/";

  useEffect(() => {
    const fetchSpecialItems = async () => {
      try {
        const res = await fetch(`${BASE_URL}special.php`);
        const data = await res.json();

        if (Array.isArray(data.items)) {
          setSpecialMenu(data.items);
        } else {
          setSpecialMenu([]);
        }
      } catch (err) {
        console.error("Error fetching specials:", err);
        setSpecialMenu([]);
      } finally {
        setLoading(false);
      }
    };

    fetchSpecialItems();
  }, []);

  const visibleItems = showAll
    ? specialMenu
    : specialMenu.slice(0, initialVisible);

  const containerVariants = {
    hidden: {},
    show: { transition: { staggerChildren: 0.15 } },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30, scale: 0.95 },
    show: { opacity: 1, y: 0, scale: 1, transition: { duration: 0.5, ease: "easeOut" } },
  };

  if (loading)
    return <div className="text-center py-20 text-neutral-500">Loading specials...</div>;

  if (specialMenu.length === 0)
    return <div className="text-center py-20 text-neutral-500">No special items available.</div>;

  return (
    <section className={`container mx-auto py-14 ${className}`} aria-labelledby="special-menu">
      {/* Header */}
      <div className="relative mb-4">
        <div className="text-center">
          <h2 id="special-menu" className="font-display text-3xl font-extrabold md:text-4xl">
            Special Menu
          </h2>
          <p className="mx-auto mt-2 max-w-2xl text-neutral-600">
            Our chef's picks for today. Tap buy to taste happiness.
          </p>
        </div>

        {/* View All / Show Less Button */}
        {specialMenu.length > initialVisible && (
          <div className="absolute right-0 top-0 z-10 mt-2 md:mt-0">
            <button
              onClick={() => setShowAll((v) => !v)}
              className="rounded-md bg-gradient-to-r from-orange-500 to-red-500 px-3 py-2 text-sm font-semibold text-white shadow hover:opacity-90 transition"
              aria-expanded={showAll}
            >
              {showAll ? "Show Less" : `View All (${specialMenu.length})`}
            </button>
          </div>
        )}
      </div>

      {/* Menu Items */}
      <motion.div
        className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-4"
        variants={containerVariants}
        initial="hidden"
        animate="show"
      >
        {visibleItems.map((item) => {
          const message = `Hi, I want to order: ${item.title} for Rs. ${Number(item.price).toFixed(2)}`;
          const whatsappLink = `https://wa.me/${phoneNumber}?text=${encodeURIComponent(message)}`;

          return (
            <motion.article
              key={item.id}
              className="group w-full overflow-hidden rounded-2xl bg-white shadow-md transition-transform hover:scale-[1.02]"
              variants={itemVariants}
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
                    src={item.image ? `${BASE_URL}${item.image}` : "/placeholder.png"}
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
                    Rs. {Number(item.price).toFixed(2)}
                  </div>
                </div>

                {item.originalPrice && Number(item.originalPrice) > 0 ? (
                  <div className="mt-2 flex items-center justify-between text-sm">
                    <div className="flex items-center gap-2">
                      <span className="text-neutral-400 line-through">
                        Rs. {Number(item.originalPrice).toFixed(2)}
                      </span>
                      <span className="text-red-500 font-semibold">
                        Save Rs. {(Number(item.originalPrice) - Number(item.price)).toFixed(2)}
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
      </motion.div>
    </section>
  );
}
