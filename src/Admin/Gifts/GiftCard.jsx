import { Edit, Trash2, Star } from "lucide-react";

export default function GiftCard({ gift, onEdit, onDelete }) {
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

  const itemsArray = gift.items
    ? (typeof gift.items === "string"
        ? gift.items
            .split(/[\n,]+/g) // allow "a,b" or "a\nb"
            .map((i) => i.trim())
            .filter(Boolean)
        : gift.items)
    : [];

  return (
    <div className="bg-white rounded-2xl overflow-hidden shadow hover:shadow-lg transition">
      {/* Image Container */}
      <div className="relative w-full h-48 bg-gray-200 overflow-hidden group">
        {gift.image ? (
          <img
            src={
              gift.image.startsWith("http")
                ? gift.image
                : `http://localhost/valoure/${gift.image}`
            }
            alt={gift.name}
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
          {gift.isNewArrival && (
            <div className="bg-red-500 text-white text-xs px-2 py-1 rounded-full font-semibold">
              New Arrival
            </div>
          )}
        </div>

        {/* Stock Badge */}
        <div className={`absolute top-2 right-2 text-xs px-2 py-1 rounded-full font-semibold ${stockColors[gift.stock]}`}>
          {stockLabels[gift.stock]}
        </div>
      </div>

      {/* Content */}
      <div className="p-4">
        <div className="mb-3">
          <h3 className="text-base font-['Playfair_Display'] font-semibold line-clamp-1">
            {gift.name}
          </h3>
          <span className="text-xs bg-purple-100 text-purple-700 px-2 py-0.5 rounded-full inline-block mt-1">
            Gift Set
          </span>
        </div>

        {/* Description */}
        <p className="text-gray-600 text-xs mb-2 line-clamp-2">
          {gift.description}
        </p>

        {/* Rating */}
        {gift.rating && (
          <div className="flex items-center gap-2 mb-3 pb-3 border-b border-gray-200">
            <div className="flex">
              {[...Array(5)].map((_, i) => (
                <Star
                  key={i}
                  className="w-3 h-3 fill-current"
                  style={{ color: i < Math.floor(gift.rating) ? '#d4a5a5' : '#e5e5e5' }}
                />
              ))}
            </div>
            <span className="text-xs text-gray-600">
              {gift.rating} ({gift.reviews || 0})
            </span>
          </div>
        )}

        {/* Items Count */}
        {itemsArray.length > 0 && (
          <div className="mb-3 pb-3 border-b border-gray-200">
            <span className="text-xs text-gray-600">
              📦 {itemsArray.length} items included
            </span>
            <ul className="mt-2 space-y-1 text-xs text-gray-600 list-disc pl-5">
              {itemsArray.slice(0, 5).map((item, idx) => (
                <li key={idx} className="line-clamp-1">
                  {item}
                </li>
              ))}
              {itemsArray.length > 5 && (
                <li className="text-gray-500 list-none pl-0">+{itemsArray.length - 5} more</li>
              )}
            </ul>
          </div>
        )}

        {/* Price */}
        <div className="mb-4">
          {gift.discountPrice && parseFloat(gift.discountPrice) > 0 ? (
            <div className="flex items-center gap-2 flex-wrap">
              {/* Original Price (cut) */}
              <span className="text-gray-400 line-through text-sm">
                ${parseFloat(gift.price).toFixed(2)}
              </span>

              {/* Discount Price */}
              <span className="text-[#d4a5a5] font-bold text-lg">
                ${parseFloat(gift.discountPrice).toFixed(2)}
              </span>

              {/* Discount % Badge */}
              <span className="text-xs bg-red-100 text-red-600 px-2 py-0.5 rounded font-semibold">
                {Math.round(
                  ((gift.price - gift.discountPrice) / gift.price) * 100
                )}% OFF
              </span>
            </div>
          ) : (
            <span className="font-bold text-lg">
              ${parseFloat(gift.price).toFixed(2)}
            </span>
          )}
        </div>

        {/* Action Buttons */}
        <div className="flex gap-2">
          <button
            onClick={() => onEdit(gift)}
            className="flex-1 bg-blue-500 hover:bg-blue-600 text-white py-2 rounded-lg flex items-center justify-center gap-2 transition text-sm"
          >
            <Edit className="w-4 h-4" />
            Edit
          </button>
          <button
            onClick={() => onDelete(gift.id)}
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
