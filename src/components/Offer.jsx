import { useState, useEffect } from "react";
import { motion } from "framer-motion";

export default function SpecialOffers({ className = "" }) {
  const [offers, setOffers] = useState([]);
  const [showAll, setShowAll] = useState(false);
  const initialVisible = 3;

  const firstRow = offers.slice(0, initialVisible);
  const extraRow = showAll ? offers.slice(initialVisible) : [];

  const containerVariants = {
    hidden: {},
    show: { transition: { staggerChildren: 0.15 } },
  };

  const cardVariants = {
    hidden: { opacity: 0, y: 30 },
    show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } },
  };

  const cardBg = "bg-gradient-to-r from-orange-500 to-red-500";
  const whatsappLink = "https://wa.me/94778266824";

  const cardClass = `
    w-full sm:w-[45%] md:w-[30%]
    relative overflow-hidden rounded-2xl p-6 shadow-sm
    transform transition-all duration-500 hover:-translate-y-1 hover:shadow-lg
    ${cardBg}
  `;

  // Fetch offers from backend
// Fetch offers from backend
useEffect(() => {
  async function fetchOffers() {
    try {
      const res = await fetch("http://localhost/swigo/offers.php?query=specialoffer");
      const data = await res.json();
      if (data.items) {
        setOffers(data.items);
      }
    } catch (err) {
      console.error("Failed to fetch offers:", err);
    }
  }
  fetchOffers();
}, []);


  return (
    <section className={`container my-10 ${className}`} aria-labelledby="special-offers">
      <div className="w-full px-4 mx-auto">
        {offers.length > initialVisible && (
          <div className="flex justify-end mb-6">
            <button
              onClick={() => setShowAll(!showAll)}
              className="rounded-md bg-gradient-to-r from-orange-500 to-red-500 px-4 py-2 text-sm font-semibold text-white shadow hover:opacity-90 transition"
            >
              {showAll ? "Show Less" : `View All (${offers.length})`}
            </button>
          </div>
        )}

        {/* First row */}
        <motion.div
          className="flex flex-wrap gap-4 justify-center"
          variants={containerVariants}
          initial="hidden"
          animate="show"
        >
          {firstRow.map((o) => (
            <motion.article
              key={o.id}
              className={cardClass}
              variants={cardVariants}
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.97 }}
            >
              <div className="flex h-full flex-col justify-between gap-4">
                <div>
                  <h3 className="text-2xl font-extrabold text-white">{o.title}</h3>
                  <p className="mt-2 text-sm text-white/90">{o.description}</p>
                  <p className="mt-1 text-xl font-semibold text-white">{o.subtitle}</p>
                </div>
                <div className="mt-4">
                  <a
                    href={whatsappLink}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-block rounded-full px-4 py-2 text-sm font-semibold shadow-sm bg-white text-primary hover:bg-gray-100 transition animate-pulse"
                  >
                    Order Now
                  </a>
                </div>
              </div>
            </motion.article>
          ))}
        </motion.div>

        {/* Extra row */}
        {extraRow.length > 0 && (
          <motion.div
            className="flex flex-wrap gap-4 justify-start mt-4"
            variants={containerVariants}
            initial="hidden"
            animate="show"
          >
            {extraRow.map((o) => (
              <motion.article
                key={o.id}
                className={cardClass}
                variants={cardVariants}
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.97 }}
              >
                <div className="flex h-full flex-col justify-between gap-4">
                  <div>
                    <h3 className="text-2xl font-extrabold text-white">{o.title}</h3>
                    <p className="mt-2 text-sm text-white/90">{o.description}</p>
                    <p className="mt-1 text-xl font-semibold text-white">{o.subtitle}</p>
                  </div>
                  <div className="mt-4">
                    <a
                      href={whatsappLink}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-block rounded-full px-4 py-2 text-sm font-semibold shadow-sm bg-white text-primary hover:bg-gray-100 transition animate-pulse"
                    >
                      Order Now
                    </a>
                  </div>
                </div>
              </motion.article>
            ))}
          </motion.div>
        )}
      </div>
    </section>
  );
}
