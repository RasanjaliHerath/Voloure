import { Edit, Trash2, Star } from "lucide-react";

export default function ProductCard({ product, onEdit, onDelete }) {
  const stockColors = {
    'in-stock': 'bg-green-100 text-green-700',
    'low-stock': 'bg-orange-100 text-orange-700',
    'out-of-stock': 'bg-gray-100 text-gray-700'
  };

  const stockLabels = {
    'in-stock': 'In Stock',
    'low-stock': 'Low Stock',
    'out-of-stock': 'Out of Stock'
  };

  return (
    <div className="bg-white rounded-2xl overflow-hidden shadow hover:shadow-lg transition">
      {/* Image Container */}
      <div className="relative w-full h-48 bg-gray-200 overflow-hidden group">
        {product.image ? (
          <img
            src={
              product.image.startsWith("http")
                ? product.image
                : `http://localhost/valoure/${product.image}`
            }
            alt={product.name}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform"
            onError={(e) => {
              e.target.style.display = "none";
            }}
          />
        ) : (
          <div className="w-full h-full flex items-center justify-center text-gray-400">
            No Image
          </div>
        )}

        {/* Badges */}
        <div className="absolute top-2 left-2 space-y-1">
          {product.is_new_arrival == 1 && (
            <div className="bg-red-500 text-white text-xs px-2 py-1 rounded-full font-semibold">
              New Arrival
            </div>
          )}
        </div>

        {/* Stock Badge */}
        <div className={`absolute top-2 right-2 text-xs px-2 py-1 rounded-full font-semibold ${stockColors[product.stock]}`}>
          {stockLabels[product.stock]}
        </div>
      </div>

      {/* Content */}
      <div className="p-4">
        <div className="mb-3">
          <h3 className="text-base font-['Playfair_Display'] font-semibold line-clamp-1">
            {product.name}
          </h3>
          <span className="text-xs bg-[#f5e6e8] text-[#d4a5a5] px-2 py-0.5 rounded-full inline-block mt-1">
            {product.category}
          </span>
        </div>

        {/* Rating */}
        {product.rating && (
          <div className="flex items-center gap-2 mb-3 pb-3 border-b border-gray-200">
            <div className="flex">
              {[...Array(5)].map((_, i) => (
                <Star
                  key={i}
                  className="w-3 h-3 fill-current"
                  style={{ color: i < Math.floor(product.rating) ? '#d4a5a5' : '#e5e5e5' }}
                />
              ))}
            </div>
            <span className="text-xs text-gray-600">
              {product.rating} ({product.reviews || 0})
            </span>
          </div>
        )}

        {/* Price */}
      {product.discount_price && parseFloat(product.discount_price) > 0 ? (
  <div className="flex items-center gap-2 flex-wrap">
    <span className="text-gray-400 line-through text-sm">
      Rs {parseFloat(product.price).toFixed(2)}
    </span>

    <span className="text-[#d4a5a5] font-bold text-lg">
      Rs {parseFloat(product.discount_price).toFixed(2)}
    </span>

    <span className="text-xs bg-red-100 text-red-600 px-2 py-0.5 rounded font-semibold">
      {Math.round(
        ((product.price - product.discount_price) / product.price) * 100
      )}% OFF
    </span>
  </div>
) : (
  <span className="font-bold text-lg">
    Rs {parseFloat(product.price).toFixed(2)}
  </span>
)}

        {/* Action Buttons */}
        <div className="flex gap-2">
          <button
            onClick={() => onEdit(product)}
            className="flex-1 bg-blue-500 hover:bg-blue-600 text-white py-2 rounded-lg flex items-center justify-center gap-2 transition text-sm"
          >
            <Edit className="w-4 h-4" />
            Edit
          </button>
          <button
            onClick={() => onDelete(product.id)}
            className="flex-1 bg-red-500 hover:bg-red-600 text-white py-2 rounded-lg flex items-center justify-center gap-2 transition text-sm"
          >
            <Trash2 className="w-4 h-4" />
            Delete
          </button>
        </div>
      </div>
    </div>
  );
}
