import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ShoppingCart, Star, Heart, SlidersHorizontal, Search } from 'lucide-react';

const categories = ['All', 'Skincare', 'Makeup', 'Fragrance', 'Haircare', 'Body Care'];

const allProducts = [
  {
    id: 1,
    name: 'Radiant Glow Serum',
    category: 'Skincare',
    price: 125,
    rating: 4.9,
    reviews: 324,
    image: 'https://images.unsplash.com/photo-1630398777649-cdfc7c5e8a24?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxsdXh1cnklMjBza2luY2FyZSUyMHByb2R1Y3R8ZW58MXx8fHwxNzYxNTA3OTA2fDA&ixlib=rb-4.1.0&q=80&w=1080',
    featured: true
  },
  {
    id: 2,
    name: 'Velvet Rose Perfume',
    category: 'Fragrance',
    price: 195,
    rating: 5.0,
    reviews: 567,
    image: 'https://images.unsplash.com/photo-1713999327513-1f45210c47ce?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwaW5rJTIwcGVyZnVtZSUyMGJvdHRsZXxlbnwxfHx8fDE3NjE1MzYwOTZ8MA&ixlib=rb-4.1.0&q=80&w=1080',
    featured: true
  },
  // ... add the rest of your products
];

export default function ShopPage() {
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [sortBy, setSortBy] = useState('featured');
  const [favorites, setFavorites] = useState([]);

  const toggleFavorite = (productId) => {
    setFavorites(prev =>
      prev.includes(productId) ? prev.filter(id => id !== productId) : [...prev, productId]
    );
  };

  const filteredProducts = allProducts
    .filter(product => selectedCategory === 'All' || product.category === selectedCategory)
    .sort((a, b) => {
      if (sortBy === 'price-low') return a.price - b.price;
      if (sortBy === 'price-high') return b.price - a.price;
      if (sortBy === 'rating') return b.rating - a.rating;
      return b.featured ? 1 : -1;
    });

  return (
    <div className="min-h-screen pt-32 pb-24 px-6 bg-gradient-to-b from-[#faf8f7] to-white">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="text-center mb-16">
          <h1 className="font-['Playfair_Display'] text-5xl md:text-7xl mb-4">Shop Collection</h1>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Discover our curated selection of luxury beauty essentials
          </p>
        </motion.div>

        {/* Search and Filters */}
        <div className="mb-12 space-y-6">
          {/* Search Bar */}
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }} className="max-w-2xl mx-auto">
            <div className="relative">
              <Search className="absolute left-6 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
              <input
                type="text"
                placeholder="Search for products..."
                className="w-full pl-14 pr-6 py-4 rounded-full border border-gray-200 focus:outline-none focus:border-[#d4a5a5] transition-colors bg-white shadow-sm"
              />
            </div>
          </motion.div>

          {/* Category Filters */}
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }} className="flex flex-wrap justify-center gap-3">
            {categories.map(category => (
              <button
                key={category}
                onClick={() => setSelectedCategory(category)}
                className={`px-6 py-2 rounded-full transition-all duration-300 ${
                  selectedCategory === category
                    ? 'bg-[#d4a5a5] text-white shadow-lg'
                    : 'bg-white text-gray-600 hover:bg-[#f5e6e8] border border-gray-200'
                }`}
              >
                {category}
              </button>
            ))}
          </motion.div>

          {/* Sort */}
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 }} className="flex flex-col sm:flex-row justify-between items-center gap-4">
            <p className="text-gray-600">Showing {filteredProducts.length} products</p>
            <div className="flex items-center gap-2">
              <SlidersHorizontal className="w-4 h-4 text-gray-600" />
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
                className="rounded-full border border-gray-200 px-4 py-2 focus:outline-none"
              >
                <option value="featured">Featured</option>
                <option value="price-low">Price: Low to High</option>
                <option value="price-high">Price: High to Low</option>
                <option value="rating">Highest Rated</option>
              </select>
            </div>
          </motion.div>
        </div>

        {/* Products Grid */}
        <AnimatePresence mode="wait">
          <motion.div key={selectedCategory} initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredProducts.map((product, index) => (
              <motion.div key={product.id} initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: index * 0.1 }} className="group relative">
                {/* Product Card */}
                <div className="bg-white rounded-3xl overflow-hidden shadow-sm hover:shadow-2xl transition-all duration-500">
                  {/* Image */}
                  <div className="relative aspect-square overflow-hidden bg-gradient-to-br from-[#f5e6e8] to-[#faf8f7]">
                    <img src={product.image} alt={product.name} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" />

                    {/* Favorite */}
                    <button onClick={() => toggleFavorite(product.id)} className="absolute top-4 right-4 w-10 h-10 rounded-full bg-white/90 backdrop-blur-sm flex items-center justify-center hover:bg-white transition-colors shadow-lg">
                      <Heart className={`w-5 h-5 transition-colors ${favorites.includes(product.id) ? 'fill-[#d4a5a5] text-[#d4a5a5]' : 'text-gray-400'}`} />
                    </button>

                    {/* Category Badge */}
                    <div className="absolute top-4 left-4 bg-white/90 backdrop-blur-sm px-4 py-1 rounded-full text-sm">
                      {product.category}
                    </div>

                    {/* Quick Add */}
                    <div className="absolute inset-x-0 bottom-0 p-4 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                      <button className="w-full bg-white text-black hover:bg-white/90 rounded-full shadow-lg flex items-center justify-center py-2">
                        <ShoppingCart className="w-4 h-4 mr-2" /> Quick Add
                      </button>
                    </div>
                  </div>

                  {/* Product Info */}
                  <div className="p-6 space-y-3">
                    <h3 className="font-['Playfair_Display'] text-xl group-hover:text-[#d4a5a5] transition-colors">{product.name}</h3>

                    <div className="flex items-center gap-2">
                      <div className="flex">
                        {[...Array(5)].map((_, i) => (
                          <Star key={i} className="w-4 h-4 fill-current" style={{ color: i < Math.floor(product.rating) ? '#d4a5a5' : '#e5e5e5' }} />
                        ))}
                      </div>
                      <span className="text-sm text-gray-500">{product.rating} ({product.reviews})</span>
                    </div>

                    <div className="flex items-center justify-between">
                      <p className="text-2xl">${product.price}</p>
                      <button className="rounded-full border border-[#d4a5a5] text-[#d4a5a5] hover:bg-[#d4a5a5] hover:text-white px-4 py-2">
                        View Details
                      </button>
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
}
