import { useState } from "react";
import { motion } from "framer-motion";
import { Gift, Check, Star, Sparkles } from "lucide-react";

const giftSets = [
  {
    id: 1,
    name: "Luxury Skincare Set",
    description: "Complete skincare routine with cleanser, serum, and moisturizer",
    price: 220,
    rating: 4.9,
    image: "https://images.unsplash.com/photo-1600185365483-26d7a4cc7519?auto=format&fit=crop&w=1080&q=80",
    includes: ["Cleanser", "Face Serum", "Moisturizer", "Night Cream"]
  },
  {
    id: 2,
    name: "Makeup Essentials Kit",
    description: "Perfect makeup starter kit with premium products",
    price: 180,
    rating: 4.7,
    image: "https://images.unsplash.com/photo-1583241800698-cc0ec5a8d3a3?auto=format&fit=crop&w=1080&q=80",
    includes: ["Foundation", "Lipstick", "Mascara", "Blush Palette"]
  },
  {
    id: 3,
    name: "Spa Relaxation Box",
    description: "Indulge in a spa experience at home",
    price: 150,
    rating: 4.8,
    image: "https://images.unsplash.com/photo-1612817288484-6f916006741a?auto=format&fit=crop&w=1080&q=80",
    includes: ["Bath Salts", "Aromatic Oils", "Face Mask", "Body Lotion"]
  },
  {
    id: 4,
    name: "Fragrance Gift Set",
    description: "Elegant perfume collection for every occasion",
    price: 200,
    rating: 4.9,
    image: "https://images.unsplash.com/photo-1615634262417-38a4c3c92e06?auto=format&fit=crop&w=1080&q=80",
    includes: ["Day Perfume", "Night Perfume", "Travel Spray", "Body Mist"]
  }
];

export default function GiftSetPage() {
  const [selectedSet, setSelectedSet] = useState(null);

  const handleAddToCart = () => {
    if (selectedSet) {
      alert("Gift set added to cart 🎁");
    }
  };

  return (
    <div className="min-h-screen pt-32 pb-24 px-6 bg-gradient-to-b from-[#fff5f7] via-white to-[#faf8f7]">

      <div className="max-w-7xl mx-auto">

        {/* Header */}
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="text-center mb-16">
          <div className="inline-flex items-center gap-2 px-6 py-2 bg-white rounded-full border border-[#d4a5a5]/20 mb-6 justify-center">
            <Gift className="w-4 h-4 text-[#d4a5a5]" />
            <span className="text-sm text-[#d4a5a5]">Perfect Gifts</span>
          </div>

          <h1 className="font-['Playfair_Display'] text-5xl md:text-7xl mb-4">
            Gift Sets
          </h1>

          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Discover beautifully curated gift sets for your loved ones or yourself
          </p>
        </motion.div>

        {/* Gift Sets Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-16">
          {giftSets.map((set, index) => (
            <motion.div
              key={set.id}
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
            >
              <div
                className={`overflow-hidden cursor-pointer transition-all duration-300 rounded-3xl bg-white shadow-sm ${
                  selectedSet === set.id
                    ? "ring-2 ring-[#d4a5a5] shadow-2xl"
                    : "hover:shadow-xl"
                }`}
                onClick={() => setSelectedSet(set.id)}
              >
                <div className="grid grid-cols-1 md:grid-cols-2">

                  {/* Image */}
                  <div className="relative aspect-square md:aspect-auto">
                    <img src={set.image} alt={set.name} className="w-full h-full object-cover" />

                    {selectedSet === set.id && (
                      <div className="absolute top-4 right-4 w-8 h-8 rounded-full bg-[#d4a5a5] flex items-center justify-center">
                        <Check className="w-5 h-5 text-white" />
                      </div>
                    )}
                  </div>

                  {/* Content */}
                  <div className="p-6 flex flex-col justify-between">

                    <div>
                      <h3 className="font-['Playfair_Display'] text-2xl mb-3">
                        {set.name}
                      </h3>

                      <p className="text-gray-600 mb-4 text-sm">
                        {set.description}
                      </p>

                      {/* Includes */}
                      <div className="space-y-2 mb-4">
                        {set.includes.map((item) => (
                          <div key={item} className="flex items-center gap-2 text-sm">
                            <Sparkles className="w-4 h-4 text-[#d4a5a5]" />
                            <span className="text-gray-600">{item}</span>
                          </div>
                        ))}
                      </div>

                      {/* Rating */}
                      <div className="flex items-center gap-2 mb-4">
                        <Star className="w-4 h-4 text-yellow-500" />
                        <span className="text-sm text-gray-600">{set.rating}</span>
                      </div>
                    </div>

                    {/* Price */}
                    <div className="flex justify-between items-center pt-4 border-t border-gray-100">
                      <span className="text-xl font-semibold">${set.price}</span>
                    </div>

                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Add to Cart Section */}
        {selectedSet && (
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            className="bg-white rounded-3xl p-8 shadow-xl"
          >
            <h2 className="font-['Playfair_Display'] text-3xl mb-8 text-center">
              Gift Set Summary
            </h2>

            <div className="max-w-xl mx-auto text-center">
              <p className="mb-4 text-gray-600">
                {giftSets.find(g => g.id === selectedSet)?.name}
              </p>

              <p className="text-2xl mb-6 font-semibold">
                ${giftSets.find(g => g.id === selectedSet)?.price}
              </p>

              <button
                onClick={handleAddToCart}
                className="w-full bg-[#d4a5a5] hover:bg-[#c19595] text-white py-6 rounded-full shadow-lg"
              >
                Add to Cart 🎁
              </button>
            </div>
          </motion.div>
        )}

      </div>
    </div>
  );
}