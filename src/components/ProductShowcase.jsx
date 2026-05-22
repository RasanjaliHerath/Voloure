import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ShoppingCart, Star, Calendar } from 'lucide-react';
<<<<<<< HEAD
import radiant from '../assets/Voluredi/radiant.webp';
import perfume from '../assets/Voluredi/perfume.webp';
import makeup from '../assets/Voluredi/makeup.webp';

=======
>>>>>>> a69a8d52ec3859a667f2e97e54c066d318036fea

const products = [
  {
    id: 1,
    name: 'Radiant Glow Serum',
    category: 'Skincare',
    price: 125,
    rating: 4.9,
    reviews: 324,
<<<<<<< HEAD
    image: radiant,
=======
    image: 'https://images.unsplash.com/photo-1630398777649-cdfc7c5e8a24?auto=format&fit=crop&w=1080&q=80',
>>>>>>> a69a8d52ec3859a667f2e97e54c066d318036fea
  },
  {
    id: 2,
    name: 'Velvet Rose Perfume',
    category: 'Fragrance',
    price: 195,
    rating: 5.0,
    reviews: 567,
<<<<<<< HEAD
    image: perfume,
=======
    image: 'https://images.unsplash.com/photo-1713999327513-1f45210c47ce?auto=format&fit=crop&w=1080&q=80',
>>>>>>> a69a8d52ec3859a667f2e97e54c066d318036fea
  },
  {
    id: 3,
    name: 'Luxury Makeup Set',
    category: 'Cosmetics',
    price: 285,
    rating: 4.8,
    reviews: 892,
<<<<<<< HEAD
    image: makeup,
=======
    image: 'https://images.unsplash.com/photo-1623922716483-0257778096cb?auto=format&fit=crop&w=1080&q=80',
>>>>>>> a69a8d52ec3859a667f2e97e54c066d318036fea
  },
];

export default function ProductShowcase() {
  const [hoveredProduct, setHoveredProduct] = useState(null);

  return (
    <section id="products" className="py-24 px-6 bg-white">
      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="font-['Playfair_Display'] text-4xl md:text-6xl mb-4">
            Signature Collection
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Handpicked luxury beauty essentials crafted with the finest ingredients
          </p>
        </motion.div>

        {/* Product Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {products.map((product, index) => (
            <motion.div
              key={product.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.15, duration: 0.6 }}
              onHoverStart={() => setHoveredProduct(product.id)}
              onHoverEnd={() => setHoveredProduct(null)}
              className="group relative"
            >
              {/* Product Image */}
              <div className="relative aspect-square rounded-3xl overflow-hidden mb-6 bg-gradient-to-br from-[#f5e6e8] to-[#faf8f7]">
                <img
                  src={product.image}
                  alt={product.name}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                  loading="lazy"
                />

                {/* Glow Overlay */}
                <AnimatePresence>
                  {hoveredProduct === product.id && (
                    <motion.div
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      exit={{ opacity: 0 }}
                      className="absolute inset-0 bg-gradient-to-t from-[#d4a5a5]/40 to-transparent"
                    />
                  )}
                </AnimatePresence>

                {/* Category Label */}
                <div className="absolute top-4 right-4 bg-white/90 backdrop-blur-sm px-4 py-1 rounded-full text-sm shadow">
                  {product.category}
                </div>

                {/* Hover Buttons */}
                <AnimatePresence>
                  {hoveredProduct === product.id && (
                    <motion.div
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: 20 }}
                      className="absolute inset-x-0 bottom-0 p-6 flex gap-3"
                    >
                      <button className="flex-1 bg-white text-black hover:bg-white/90 rounded-full shadow-lg py-3 transition-all duration-300 flex justify-center items-center">
                        <ShoppingCart className="w-4 h-4 mr-2" />
                        Add to Cart
                      </button>

                      <button className="flex-1 bg-white/90 backdrop-blur-sm border border-white hover:bg-white rounded-full shadow-lg py-3 transition-all duration-300 flex justify-center items-center">
                        <Calendar className="w-4 h-4 mr-2" />
                        Book Now
                      </button>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>

              {/* Product Info */}
              <div className="space-y-2 text-center md:text-left">
                <h3 className="font-['Playfair_Display'] text-2xl">{product.name}</h3>

                <div className="flex items-center justify-center md:justify-start gap-2">
                  <div className="flex">
                    {[...Array(5)].map((_, i) => (
                      <Star
                        key={i}
                        className="w-4 h-4"
                        style={{
                          color: i < Math.floor(product.rating) ? '#d4a5a5' : '#e5e5e5',
                          fill: i < Math.floor(product.rating) ? '#d4a5a5' : 'none',
                        }}
                      />
                    ))}
                  </div>
                  <span className="text-sm text-gray-500">
                    {product.rating} ({product.reviews})
                  </span>
                </div>

                <motion.p
                  className="text-2xl"
                  animate={{
                    color: hoveredProduct === product.id ? '#d4a5a5' : '#000000',
                  }}
                  transition={{ duration: 0.3 }}
                >
                  ${product.price}
                </motion.p>
              </div>
            </motion.div>
          ))}
        </div>

        {/* View All Button */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.6 }}
          className="text-center mt-16"
        >
          <button className="border-2 border-[#d4a5a5] text-[#d4a5a5] hover:bg-[#d4a5a5] hover:text-white px-8 py-4 rounded-full transition-all duration-300 text-lg font-medium">
            View All Products
          </button>
        </motion.div>
      </div>
    </section>
  );
}
