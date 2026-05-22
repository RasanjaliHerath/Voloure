<<<<<<< HEAD
import { useEffect, useMemo, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Star, Heart, SlidersHorizontal, Search } from 'lucide-react';

const categories = ['All', 'Skincare', 'Makeup', 'Fragrance', 'Haircare', 'Body Care'];

const PRODUCTS_API_BASE = "http://localhost/valoure/product.php";

const toImageUrl = (image) => {
  if (!image) return image;
  if (typeof image !== "string") return image;
  if (image.startsWith("http")) return image;
  return `http://localhost/valoure/${image}`;
};

const normalizeProduct = (row) => ({
  ...row,
  discountPrice: row.discountPrice ?? row.discount_price ?? "",
  isNewArrival: Boolean(row.isNewArrival ?? row.is_new_arrival ?? row.is_new_arrival === "1"),
  featured: Boolean(row.featured ?? row.is_featured ?? row.is_featured === "1"),
  image: toImageUrl(row.image),
  rating: row.rating ? Number(row.rating) : row.rating,
  reviews: row.reviews ? Number(row.reviews) : row.reviews,
});
=======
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
>>>>>>> a69a8d52ec3859a667f2e97e54c066d318036fea

export default function ShopPage() {
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [sortBy, setSortBy] = useState('featured');
  const [favorites, setFavorites] = useState([]);
<<<<<<< HEAD
  const [searchQuery, setSearchQuery] = useState("");
  const [allProducts, setAllProducts] = useState([]);
  const [currentPage, setCurrentPage] = useState(1);

  const ITEMS_PER_PAGE = 9;

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const res = await fetch(`${PRODUCTS_API_BASE}?action=get`);
        const data = await res.json();

        if (data.status !== "success") {
          setAllProducts([]);
          return;
        }

        const rows = data.products || data.items || data.data || [];
        setAllProducts((rows || []).map(normalizeProduct));
      } catch (err) {
        console.error("Error fetching products:", err);
        setAllProducts([]);
      }
    };

    fetchProducts();
  }, []);

  useEffect(() => {
    setCurrentPage(1);
  }, [selectedCategory, sortBy, searchQuery]);
=======
>>>>>>> a69a8d52ec3859a667f2e97e54c066d318036fea

  const toggleFavorite = (productId) => {
    setFavorites(prev =>
      prev.includes(productId) ? prev.filter(id => id !== productId) : [...prev, productId]
    );
  };

<<<<<<< HEAD
  const filteredProducts = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();
    const selectedCategoryLower = selectedCategory.toLowerCase();

    return allProducts
      .filter((product) => {
        const categoryMatch =
          selectedCategory === "All" ||
          (product.category || "").toLowerCase() === selectedCategoryLower;

        const searchMatch =
          !query ||
          (product.name || "").toLowerCase().includes(query) ||
          (product.category || "").toLowerCase().includes(query);

        return categoryMatch && searchMatch;
      })
      .sort((a, b) => {
        const aPrice = Number(a.discountPrice || a.price || 0);
        const bPrice = Number(b.discountPrice || b.price || 0);

        if (sortBy === 'price-low') return aPrice - bPrice;
        if (sortBy === 'price-high') return bPrice - aPrice;
        if (sortBy === 'rating') return Number(b.rating || 0) - Number(a.rating || 0);
        return b.featured ? 1 : -1;
      });
  }, [allProducts, searchQuery, selectedCategory, sortBy]);

  const totalPages = Math.ceil(filteredProducts.length / ITEMS_PER_PAGE) || 1;
  const startIdx = (currentPage - 1) * ITEMS_PER_PAGE;
  const endIdx = startIdx + ITEMS_PER_PAGE;
  const paginatedProducts = filteredProducts.slice(startIdx, endIdx);

  const handlePageChange = (page) => {
    if (page >= 1 && page <= totalPages) {
      setCurrentPage(page);
      window.scrollTo(0, 0);
    }
  };

  const getPageNumbers = () => {
    const pages = [];
    const maxVisible = 5;

    if (totalPages <= maxVisible) {
      for (let i = 1; i <= totalPages; i++) pages.push(i);
    } else {
      pages.push(1);
      if (currentPage > 3) pages.push("...");

      for (
        let i = Math.max(2, currentPage - 1);
        i <= Math.min(totalPages - 1, currentPage + 1);
        i++
      ) {
        if (!pages.includes(i)) pages.push(i);
      }

      if (currentPage < totalPages - 2) pages.push("...");
      pages.push(totalPages);
    }

    return pages;
  };
=======
  const filteredProducts = allProducts
    .filter(product => selectedCategory === 'All' || product.category === selectedCategory)
    .sort((a, b) => {
      if (sortBy === 'price-low') return a.price - b.price;
      if (sortBy === 'price-high') return b.price - a.price;
      if (sortBy === 'rating') return b.rating - a.rating;
      return b.featured ? 1 : -1;
    });
>>>>>>> a69a8d52ec3859a667f2e97e54c066d318036fea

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
<<<<<<< HEAD
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
=======
>>>>>>> a69a8d52ec3859a667f2e97e54c066d318036fea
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
<<<<<<< HEAD
          <motion.div key={selectedCategory} initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {paginatedProducts.map((product, index) => (
              <motion.div key={product.id} initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: index * 0.1 }} className="group relative">
                {/* Product Card */}
                <div className="bg-white rounded-3xl overflow-hidden shadow-sm hover:shadow-2xl transition-all duration-500 flex flex-col h-full">
                  {/* Image */}
                  <div className="relative h-64 overflow-hidden bg-gradient-to-br from-[#f5e6e8] to-[#faf8f7]">
=======
          <motion.div key={selectedCategory} initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredProducts.map((product, index) => (
              <motion.div key={product.id} initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: index * 0.1 }} className="group relative">
                {/* Product Card */}
                <div className="bg-white rounded-3xl overflow-hidden shadow-sm hover:shadow-2xl transition-all duration-500">
                  {/* Image */}
                  <div className="relative aspect-square overflow-hidden bg-gradient-to-br from-[#f5e6e8] to-[#faf8f7]">
>>>>>>> a69a8d52ec3859a667f2e97e54c066d318036fea
                    <img src={product.image} alt={product.name} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" />

                    {/* Favorite */}
                    <button onClick={() => toggleFavorite(product.id)} className="absolute top-4 right-4 w-10 h-10 rounded-full bg-white/90 backdrop-blur-sm flex items-center justify-center hover:bg-white transition-colors shadow-lg">
                      <Heart className={`w-5 h-5 transition-colors ${favorites.includes(product.id) ? 'fill-[#d4a5a5] text-[#d4a5a5]' : 'text-gray-400'}`} />
                    </button>

                    {/* Category Badge */}
                    <div className="absolute top-4 left-4 bg-white/90 backdrop-blur-sm px-4 py-1 rounded-full text-sm">
                      {product.category}
                    </div>

<<<<<<< HEAD
                    {/* Stock Status & New Arrival Labels */}
                    <div className="absolute top-4 right-16 flex flex-col gap-2">
                      {product.isNewArrival && (
                        <span className="bg-red-500 text-white text-xs px-3 py-1 rounded-full font-semibold">
                          New Arrival
                        </span>
                      )}
                      <span className={`text-xs px-3 py-1 rounded-full font-semibold text-white ${
                        product.stock === 'out-of-stock' 
                          ? 'bg-gray-500' 
                          : product.stock === 'low-stock' 
                          ? 'bg-orange-500' 
                          : 'bg-green-500'
                      }`}>
                        {product.stock === 'out-of-stock' ? 'Out of Stock' : product.stock === 'low-stock' ? 'Low Stock' : 'In Stock'}
                      </span>
                    </div>

                  </div>

                  {/* Product Info */}
                  <div className="p-6 space-y-3 flex-1 flex flex-col">
=======
                    {/* Quick Add */}
                    <div className="absolute inset-x-0 bottom-0 p-4 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                      <button className="w-full bg-white text-black hover:bg-white/90 rounded-full shadow-lg flex items-center justify-center py-2">
                        <ShoppingCart className="w-4 h-4 mr-2" /> Quick Add
                      </button>
                    </div>
                  </div>

                  {/* Product Info */}
                  <div className="p-6 space-y-3">
>>>>>>> a69a8d52ec3859a667f2e97e54c066d318036fea
                    <h3 className="font-['Playfair_Display'] text-xl group-hover:text-[#d4a5a5] transition-colors">{product.name}</h3>

                    <div className="flex items-center gap-2">
                      <div className="flex">
                        {[...Array(5)].map((_, i) => (
                          <Star key={i} className="w-4 h-4 fill-current" style={{ color: i < Math.floor(product.rating) ? '#d4a5a5' : '#e5e5e5' }} />
                        ))}
                      </div>
                      <span className="text-sm text-gray-500">{product.rating} ({product.reviews})</span>
                    </div>

<<<<<<< HEAD
                    <div className="flex items-center justify-between mt-auto">
                      <div className="flex flex-col">
                        {product.discountPrice ? (
                          <>
                            <p className="text-lg text-gray-400 line-through">Rs.{product.price}</p>
                            <p className="text-2xl font-semibold text-[#d4a5a5]">Rs.{product.discountPrice}</p>
                          </>
                        ) : (
                          <p className="text-2xl">Rs.{product.price}</p>
                        )}
                      </div>
                      <div />
=======
                    <div className="flex items-center justify-between">
                      <p className="text-2xl">${product.price}</p>
                      <button className="rounded-full border border-[#d4a5a5] text-[#d4a5a5] hover:bg-[#d4a5a5] hover:text-white px-4 py-2">
                        View Details
                      </button>
>>>>>>> a69a8d52ec3859a667f2e97e54c066d318036fea
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </AnimatePresence>
<<<<<<< HEAD

        {/* Pagination */}
        {totalPages > 1 && (
          <div className="flex items-center justify-center gap-2 mt-12">
            <button
              onClick={() => handlePageChange(currentPage - 1)}
              disabled={currentPage === 1}
              className={`px-4 py-2 rounded-full border transition ${
                currentPage === 1
                  ? "bg-gray-100 text-gray-400 cursor-not-allowed border-gray-200"
                  : "bg-white text-gray-700 hover:bg-gray-100 border-gray-300"
              }`}
            >
              Previous
            </button>

            <div className="flex gap-1">
              {getPageNumbers().map((page, idx) => (
                <button
                  key={idx}
                  onClick={() => typeof page === "number" && handlePageChange(page)}
                  disabled={page === "..."}
                  className={`w-10 h-10 rounded-full transition border ${
                    page === "..."
                      ? "cursor-default bg-transparent border-none text-gray-400"
                      : page === currentPage
                      ? "bg-[#d4a5a5] text-white font-semibold border-[#d4a5a5]"
                      : "bg-white text-gray-700 hover:bg-gray-100 border-gray-300 hover:border-gray-400"
                  }`}
                >
                  {page}
                </button>
              ))}
            </div>

            <button
              onClick={() => handlePageChange(currentPage + 1)}
              disabled={currentPage === totalPages}
              className={`px-4 py-2 rounded-full border transition ${
                currentPage === totalPages
                  ? "bg-gray-100 text-gray-400 cursor-not-allowed border-gray-200"
                  : "bg-white text-gray-700 hover:bg-gray-100 border-gray-300"
              }`}
            >
              Next
            </button>
          </div>
        )}
=======
>>>>>>> a69a8d52ec3859a667f2e97e54c066d318036fea
      </div>
    </div>
  );
}
