import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { ShoppingBag, Star, Check, Sparkles } from 'lucide-react';

const SERVICES_API_BASE = "http://localhost/valoure/get_services.php";

const toFeaturesArray = (benefits) => {
  if (Array.isArray(benefits)) return benefits.filter(Boolean);
  if (typeof benefits !== "string") return [];
  return benefits
    .split(",")
    .map((b) => b.trim())
    .filter(Boolean);
};

const toImageUrl = (image) => {
  if (!image) return image;
  if (typeof image !== "string") return image;
  if (image.startsWith("http")) return image;
  return `http://localhost/valoure/${image}`;
};

const normalizeProduct = (row) => {
  const discountPrice =
    row.discountPrice ?? row.discount_price ?? row.discountprice ?? "";

  return {
    ...row,
    image: toImageUrl(row.image),
    discountPrice,
    // Keep existing UI fields
    features: toFeaturesArray(row.benefits),
  };
};

export default function CosmeticsPage() {
  const [products, setProducts] = useState([]);
  const [selectedProduct, setSelectedProduct] = useState(null);

  useEffect(() => {
    const fetchCosmetics = async () => {
      try {
        const res = await fetch(`${SERVICES_API_BASE}?category=cosmetics`);
        const data = await res.json();
        if (data.status === "success") {
          setProducts(
            (data.services || [])
              .filter((s) => s?.category === "cosmetics")
              .map(normalizeProduct)
          );
        } else {
          setProducts([]);
        }
      } catch (err) {
        console.error("Error fetching cosmetics:", err);
        setProducts([]);
      }
    };

    fetchCosmetics();
  }, []);

  const handleAddToCart = () => {
    if (selectedProduct) {
      alert('Product added to cart!');
    }
  };

  return (
    <div className="min-h-screen pt-32 pb-24 px-6 bg-gradient-to-b from-[#ede8f5] via-white to-[#faf8f7]">

      <div className="max-w-7xl mx-auto">

        {/* Header */}
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="text-center mb-16">
          <div className="inline-flex items-center gap-2 px-6 py-2 bg-white rounded-full border border-[#c9b8d3]/20 mb-6 justify-center">
            <ShoppingBag className="w-4 h-4 text-[#c9b8d3]" />
            <span className="text-sm text-[#c9b8d3]">Shop Premium Beauty</span>
          </div>

          <h1 className="font-['Playfair_Display'] text-5xl md:text-7xl mb-4">
            Cosmetics Retail
          </h1>

          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Discover luxury skincare, makeup, and beauty essentials crafted for you
          </p>
        </motion.div>

        {/* Products Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-16">
          {products.map((product, index) => (
            <motion.div
              key={product.id}
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
            >
              <div
                className={`overflow-hidden cursor-pointer transition-all duration-300 rounded-3xl bg-white shadow-sm ${
                  selectedProduct === product.id
                    ? 'ring-2 ring-[#c9b8d3] shadow-2xl'
                    : 'hover:shadow-xl'
                }`}
                onClick={() => setSelectedProduct(product.id)}
              >
                <div className="grid grid-cols-1 md:grid-cols-2 h-full">

                  {/* Image */}
                  <div className="relative h-64 md:h-full">
                    <img src={product.image} alt={product.name} className="w-full h-full object-cover" />

                    {selectedProduct === product.id && (
                      <div className="absolute top-4 right-4 w-8 h-8 rounded-full bg-[#c9b8d3] flex items-center justify-center">
                        <Check className="w-5 h-5 text-white" />
                      </div>
                    )}
                  </div>

                  {/* Content */}
                  <div className="p-6 flex flex-col justify-between">

                    <div>
                      <h3 className="font-['Playfair_Display'] text-2xl mb-3">
                        {product.name}
                      </h3>

                      <p className="text-gray-600 mb-4 text-sm leading-relaxed">
                        {product.description}
                      </p>

                      {/* Features */}
                      <div className="grid grid-cols-2 gap-2 mb-4">
                        {(product.features || []).map((feature) => (
                          <div key={feature} className="flex items-center gap-2 text-sm">
                            <div className="w-1.5 h-1.5 rounded-full bg-[#c9b8d3]" />
                            <span className="text-gray-600">{feature}</span>
                          </div>
                        ))}
                      </div>

                      {/* Rating */}
                      {product.rating && (
                        <div className="flex items-center gap-2 mb-4">
                          <Star className="w-4 h-4 text-yellow-500" />
                          <span className="text-sm text-gray-600">{product.rating}</span>
                        </div>
                      )}
                    </div>

                    {/* Price */}
                    <div className="flex justify-between items-center pt-4 border-t border-gray-100">
                      {product.discountPrice && parseFloat(product.discountPrice) > 0 ? (
                        <div className="flex items-center gap-2">
                          <span className="text-gray-400 line-through text-lg">
                            Rs.{product.price}
                          </span>
                          <span className="text-xl font-semibold text-[#c9b8d3]">
                            Rs.{product.discountPrice}
                          </span>
                        </div>
                      ) : (
                        <span className="text-xl font-semibold">Rs.{product.price}</span>
                      )}
                    </div>

                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Add to Cart Section */}
        {selectedProduct && (
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            className="bg-white rounded-3xl p-8 shadow-xl"
          >
            <h2 className="font-['Playfair_Display'] text-3xl mb-8 text-center">
              Product Summary
            </h2>

            <div className="max-w-xl mx-auto text-center">
              <p className="mb-4 text-gray-600">
                {products.find(p => p.id === selectedProduct)?.name}
              </p>

              <p className="text-2xl mb-6 font-semibold">
                {(() => {
                  const selected = products.find((p) => p.id === selectedProduct);
                  return selected?.discountPrice && parseFloat(selected.discountPrice) > 0 ? (
                    <span>
                      <span className="text-gray-400 line-through mr-2">Rs.{selected.price}</span>
                      <span className="text-[#c9b8d3]">Rs.{selected.discountPrice}</span>
                    </span>
                  ) : (
                    <span>Rs.{selected?.price}</span>
                  );
                })()}
              </p>

              <button
                onClick={handleAddToCart}
                className="w-full bg-[#c9b8d3] hover:bg-[#b7a5c8] text-white py-6 rounded-full shadow-lg"
              >
                Add to Cart
              </button>
            </div>
          </motion.div>
        )}

      </div>
    </div>
  );
}