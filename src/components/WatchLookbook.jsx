import { motion } from "framer-motion";
import { useState } from "react";
import ImageWithFallback from "./ui/ImageWithFallback";

export default function WatchLookbook() {
  const [selectedCategory, setSelectedCategory] = useState("all");

  const categories = [
    { id: "all", name: "All Looks" },
    { id: "executive", name: "Executive" },
    { id: "casual", name: "Casual Luxury" },
    { id: "evening", name: "Evening" },
    { id: "sporty", name: "Sport Elegant" }
  ];

  const lookbookItems = [
    {
      id: 1,
      title: "Executive Power",
      subtitle: "Rolex Submariner with Tailored Suit",
      image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?ixlib=rb-4.0.3&auto=format&fit=crop&w=1999&q=80",
      category: "executive",
      description: "The perfect marriage of precision and sophistication for the modern executive.",
      price: "$8,500",
      aspectRatio: "tall"
    },
    {
      id: 2,
      title: "Casual Elegance",
      subtitle: "Omega Speedmaster with Premium Knitwear",
      image: "https://images.unsplash.com/photo-1594576662093-b1615c6f81d1?ixlib=rb-4.0.3&auto=format&fit=crop&w=1974&q=80",
      category: "casual",
      description: "Effortless luxury for weekend sophistication.",
      price: "$4,200",
      aspectRatio: "wide"
    },
    {
      id: 3,
      title: "Evening Glamour",
      subtitle: "Cartier Santos with Evening Wear",
      image: "https://images.unsplash.com/photo-1509048191080-d2e56a057a91?ixlib=rb-4.0.3&auto=format&fit=crop&w=1964&q=80",
      category: "evening",
      description: "Timeless elegance for special occasions.",
      price: "$12,300",
      aspectRatio: "square"
    },
    {
      id: 4,
      title: "Sport Refined",
      subtitle: "TAG Heuer Monaco with Athletic Luxury",
      image: "https://images.unsplash.com/photo-1547996160-81dfa63595aa?ixlib=rb-4.0.3&auto=format&fit=crop&w=1974&q=80",
      category: "sporty",
      description: "Where performance meets luxury aesthetics.",
      price: "$6,800",
      aspectRatio: "tall"
    },
    {
      id: 5,
      title: "Boardroom Authority",
      subtitle: "Patek Philippe Calatrava with Business Attire",
      image: "https://images.unsplash.com/photo-1524592094714-0f0654e20314?ixlib=rb-4.0.3&auto=format&fit=crop&w=1999&q=80",
      category: "executive",
      description: "The ultimate statement of professional success.",
      price: "$28,500",
      aspectRatio: "wide"
    },
    {
      id: 6,
      title: "Weekend Luxury",
      subtitle: "Audemars Piguet Royal Oak with Casual Sophistication",
      image: "https://images.unsplash.com/photo-1533139502658-0198f920d8e8?ixlib=rb-4.0.3&auto=format&fit=crop&w=1974&q=80",
      category: "casual",
      description: "Relaxed elegance for the discerning gentleman.",
      price: "$18,900",
      aspectRatio: "square"
    }
  ];

  const filteredItems = selectedCategory === "all" 
    ? lookbookItems 
    : lookbookItems.filter(item => item.category === selectedCategory);

  const getGridClasses = (aspectRatio, index) => {
    const baseClasses = "group relative overflow-hidden rounded-3xl bg-black cursor-pointer";
    
    switch (aspectRatio) {
      case "tall":
        return `${baseClasses} row-span-2`;
      case "wide":
        return `${baseClasses} col-span-2`;
      case "square":
      default:
        return baseClasses;
    }
  };

  return (
    <div className="min-h-screen bg-white">
      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden bg-black">
        <div className="absolute inset-0">
          <ImageWithFallback
            src="https://images.unsplash.com/photo-1523275335684-37898b6baf30?ixlib=rb-4.0.3&auto=format&fit=crop&w=1999&q=80"
            alt="Luxury watch collection"
            className="w-full h-full object-cover opacity-40"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/50 to-black/80"></div>
        </div>

        {/* Decorative Elements */}
        <div className="absolute inset-0 overflow-hidden">
          <div className="absolute top-1/4 right-1/4 w-2 h-24 bg-amber-400 opacity-30 rotate-45"></div>
          <div className="absolute bottom-1/3 left-1/4 w-32 h-32 border-2 border-amber-400 opacity-20 rounded-full"></div>
          <div className="absolute top-1/2 right-12 w-1 h-16 bg-gradient-to-b from-amber-400 to-transparent opacity-40"></div>
        </div>

        <div className="relative z-10 container mx-auto px-4 sm:px-6 lg:px-8 text-center text-white">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, ease: "easeOut" }}
          >
            <div 
              className="inline-flex items-center gap-3 bg-amber-400/20 border border-amber-400/30 rounded-full px-8 py-4 mb-8"
              style={{ fontSize: "var(--luxe-font-size-small)", fontWeight: "var(--font-weight-medium)" }}
            >
              <div className="w-2 h-2 bg-amber-400 rounded-full animate-pulse"></div>
              <span className="text-amber-300">WATCH COLLECTION 2024</span>
            </div>
            
            <h1 
              className="mb-8 text-white leading-tight"
              style={{ 
                fontSize: "clamp(3rem, 8vw, 8rem)",
                fontWeight: "var(--font-weight-medium)",
                letterSpacing: "-0.02em"
              }}
            >
              TIME
              <br />
              <span className="text-amber-400">REDEFINED</span>
            </h1>
            
            <p 
              className="text-gray-300 max-w-3xl mx-auto mb-12 leading-relaxed"
              style={{ 
                fontSize: "var(--luxe-font-size-subheading)",
                fontWeight: "var(--font-weight-normal)"
              }}
            >
              Discover our curated collection of the world's most prestigious timepieces, 
              perfectly styled for the modern luxury lifestyle.
            </p>
            
            <motion.button
              className="luxe-button-primary inline-flex items-center gap-3 text-black"
              style={{ 
                fontSize: "var(--luxe-font-size-body)",
                fontWeight: "var(--font-weight-medium)"
              }}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              <span>Explore Collection</span>
              <div className="w-1 h-6 bg-black"></div>
            </motion.button>
          </motion.div>
        </div>

        {/* Scroll Indicator */}
        <motion.div
          className="absolute bottom-8 left-1/2 transform -translate-x-1/2 text-white"
          animate={{ y: [0, 10, 0] }}
          transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
        >
          <div className="flex flex-col items-center gap-3">
            <span 
              className="text-gray-400 uppercase tracking-wider"
              style={{ fontSize: "var(--luxe-font-size-small)" }}
            >
              Scroll
            </span>
            <div className="w-6 h-10 border-2 border-gray-400 rounded-full flex justify-center">
              <motion.div
                className="w-1 h-3 bg-amber-400 rounded-full mt-2"
                animate={{ opacity: [1, 0.3, 1] }}
                transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
              />
            </div>
          </div>
        </motion.div>
      </section>

      {/* Categories Filter */}
      <section className="py-12 bg-gray-50">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            className="flex flex-wrap justify-center gap-4"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            {categories.map((category) => (
              <button
                key={category.id}
                onClick={() => setSelectedCategory(category.id)}
                className={`px-8 py-4 rounded-full border-2 transition-all duration-300 ${
                  selectedCategory === category.id
                    ? "bg-amber-400 border-amber-400 text-black transform scale-105"
                    : "bg-white border-gray-200 text-gray-700 hover:border-amber-400 hover:text-amber-600"
                }`}
                style={{ 
                  fontSize: "var(--luxe-font-size-body)",
                  fontWeight: "var(--font-weight-medium)"
                }}
              >
                {category.name}
              </button>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Lookbook Grid */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            className="text-center mb-20"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <h2 
              className="text-black mb-6"
              style={{ 
                fontSize: "var(--luxe-font-size-heading)",
                fontWeight: "var(--font-weight-medium)"
              }}
            >
              Style Combinations
            </h2>
            <p 
              className="text-gray-600 max-w-3xl mx-auto leading-relaxed"
              style={{ 
                fontSize: "var(--luxe-font-size-body)",
                fontWeight: "var(--font-weight-normal)"
              }}
            >
              Each timepiece tells a story of craftsmanship and style. 
              Discover how luxury watches complement sophisticated fashion choices.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8 auto-rows-fr">
            {filteredItems.map((item, index) => (
              <motion.div
                key={item.id}
                className={getGridClasses(item.aspectRatio, index)}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: index * 0.1 }}
                viewport={{ once: true }}
                whileHover={{ scale: 1.02 }}
              >
                <div className="absolute inset-0">
                  <ImageWithFallback
                    src={item.image}
                    alt={item.title}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                  />
                </div>
                
                <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/30 to-transparent opacity-80 group-hover:opacity-70 transition-opacity duration-500"></div>
                
                <div className="absolute inset-0 p-8 flex flex-col justify-end text-white">
                  <motion.div
                    initial={{ y: 20, opacity: 0 }}
                    whileInView={{ y: 0, opacity: 1 }}
                    transition={{ duration: 0.6, delay: index * 0.1 + 0.3 }}
                  >
                    <div className="mb-4">
                      <div 
                        className="inline-block bg-amber-400 text-black px-4 py-2 rounded-full mb-4"
                        style={{ 
                          fontSize: "var(--luxe-font-size-small)",
                          fontWeight: "var(--font-weight-medium)"
                        }}
                      >
                        {item.price}
                      </div>
                    </div>
                    
                    <h3 
                      className="text-white mb-2"
                      style={{ 
                        fontSize: "var(--luxe-font-size-subheading)",
                        fontWeight: "var(--font-weight-medium)"
                      }}
                    >
                      {item.title}
                    </h3>
                    
                    <p 
                      className="text-amber-300 mb-4"
                      style={{ 
                        fontSize: "var(--luxe-font-size-body)",
                        fontWeight: "var(--font-weight-normal)"
                      }}
                    >
                      {item.subtitle}
                    </p>
                    
                    <p 
                      className="text-gray-300 leading-relaxed opacity-0 group-hover:opacity-100 transition-opacity duration-500 transform translate-y-4 group-hover:translate-y-0"
                      style={{ 
                        fontSize: "var(--luxe-font-size-small)",
                        fontWeight: "var(--font-weight-normal)"
                      }}
                    >
                      {item.description}
                    </p>
                  </motion.div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Story Section */}
      <section className="py-20 bg-black text-white relative overflow-hidden">
        <div className="absolute inset-0">
          <ImageWithFallback
            src="https://images.unsplash.com/photo-1520256862855-398228c41684?ixlib=rb-4.0.3&auto=format&fit=crop&w=1974&q=80"
            alt="Luxury watch detail"
            className="w-full h-full object-cover opacity-20"
          />
        </div>
        
        <div className="relative z-10 container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
            >
              <div 
                className="inline-flex items-center gap-2 bg-amber-400/20 border border-amber-400/30 rounded-full px-6 py-3 mb-8"
                style={{ fontSize: "var(--luxe-font-size-small)", fontWeight: "var(--font-weight-medium)" }}
              >
                <div className="w-2 h-2 bg-amber-400 rounded-full"></div>
                <span className="text-amber-300">HERITAGE & INNOVATION</span>
              </div>
              
              <h2 
                className="text-white mb-8"
                style={{ 
                  fontSize: "var(--luxe-font-size-heading)",
                  fontWeight: "var(--font-weight-medium)"
                }}
              >
                The Art of
                <br />
                <span className="text-amber-400">Timekeeping</span>
              </h2>
              
              <div className="space-y-6">
                <p 
                  className="text-gray-300 leading-relaxed"
                  style={{ 
                    fontSize: "var(--luxe-font-size-body)",
                    fontWeight: "var(--font-weight-normal)"
                  }}
                >
                  Every timepiece in our collection represents centuries of horological mastery, 
                  combining traditional craftsmanship with cutting-edge innovation.
                </p>
                
                <p 
                  className="text-gray-300 leading-relaxed"
                  style={{ 
                    fontSize: "var(--luxe-font-size-body)",
                    fontWeight: "var(--font-weight-normal)"
                  }}
                >
                  From the intricate mechanics of Swiss movements to the elegant design of 
                  luxury cases, each watch tells a unique story of excellence and precision.
                </p>
              </div>
              
              <motion.button
                className="luxe-button-primary mt-12 inline-flex items-center gap-3"
                style={{ 
                  fontSize: "var(--luxe-font-size-body)",
                  fontWeight: "var(--font-weight-medium)"
                }}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                <span>Discover Heritage</span>
                <div className="w-6 h-0.5 bg-black"></div>
              </motion.button>
            </motion.div>
            
            <motion.div
              className="relative"
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              viewport={{ once: true }}
            >
              <div className="aspect-[4/5] rounded-3xl overflow-hidden shadow-2xl">
                <ImageWithFallback
                  src="https://images.unsplash.com/photo-1524592094714-0f0654e20314?ixlib=rb-4.0.3&auto=format&fit=crop&w=1999&q=80"
                  alt="Master watchmaker at work"
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="absolute -bottom-8 -right-8 w-32 h-32 bg-amber-400/20 rounded-full blur-2xl"></div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Call to Action */}
      <section className="py-20 bg-gray-50">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <h2 
              className="text-black mb-8"
              style={{ 
                fontSize: "var(--luxe-font-size-heading)",
                fontWeight: "var(--font-weight-medium)"
              }}
            >
              Ready to Find Your Perfect Timepiece?
            </h2>
            
            <p 
              className="text-gray-600 mb-12 max-w-2xl mx-auto leading-relaxed"
              style={{ 
                fontSize: "var(--luxe-font-size-body)",
                fontWeight: "var(--font-weight-normal)"
              }}
            >
              Visit our flagship stores or schedule a private consultation with our watch specialists 
              to discover the timepiece that defines your personal style.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-6 justify-center">
              <motion.button
                className="luxe-button-primary inline-flex items-center gap-3"
                style={{ 
                  fontSize: "var(--luxe-font-size-body)",
                  fontWeight: "var(--font-weight-medium)"
                }}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                <span>Book Consultation</span>
              </motion.button>
              
              <motion.button
                className="luxe-button-secondary inline-flex items-center gap-3"
                style={{ 
                  fontSize: "var(--luxe-font-size-body)",
                  fontWeight: "var(--font-weight-medium)"
                }}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                <span>Visit Store</span>
              </motion.button>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
}