import { Edit, Trash2 } from "lucide-react";

export default function ServiceCard({ service, onEdit, onDelete }) {
  const benefitsArray = Array.isArray(service.benefits) 
    ? service.benefits 
    : service.benefits?.split(",").map(b => b.trim()) || [];

  return (
    <div className="bg-white rounded-2xl overflow-hidden shadow hover:shadow-lg transition">
      {/* Image */}
      <div className="relative w-full h-36 bg-gray-200 overflow-hidden">
        {service.image ? (
          <img
            src={
              service.image.startsWith("http")
                ? service.image
                : `http://localhost/valoure/${service.image}`
            }
            alt={service.name}
            className="w-full h-full object-cover"
            onError={(e) => {
              e.target.style.display = "none";
            }}
          />
        ) : (
          <div className="w-full h-full flex items-center justify-center text-gray-400">
            No Image
          </div>
        )}
      </div>

      {/* Content */}
      <div className="p-4">
        <div className="mb-2">
          <h3 className="text-base font-['Playfair_Display'] font-semibold line-clamp-1">
            {service.name}
          </h3>
          <span className="text-xs bg-[#f5e6e8] text-[#d4a5a5] px-2 py-0.5 rounded-full inline-block mt-1">
            {service.category}
          </span>
        </div>

        <p className="text-gray-600 text-xs mb-3">
          {service.description}
        </p>

        {/* Price */}
        <div className="mb-3 pb-3 border-b border-gray-200">

  {service.discountPrice && parseFloat(service.discountPrice) > 0 ? (
    <div className="flex items-center gap-2 flex-wrap">

      {/* ❌ Original Price (cut) */}
      <span className="text-gray-400 line-through text-sm">
        Rs.{parseFloat(service.price).toFixed(2)}
      </span>

      {/* ✅ Discount Price */}
      <span className="text-[#d4a5a5] font-bold text-lg">
        Rs.{parseFloat(service.discountPrice).toFixed(2)}
      </span>

      {/* 💥 Discount % Badge */}
      <span className="text-xs bg-red-100 text-red-600 px-2 py-0.5 rounded font-semibold">
        {Math.round(
          ((service.price - service.discountPrice) / service.price) * 100
        )}% OFF
      </span>

    </div>
  ) : (
    <span className="font-bold text-base">
      Rs.{parseFloat(service.price).toFixed(2)}
    </span>
  )}

  {/* Duration */}
  {service.duration && (
    <p className="text-gray-600 text-xs mt-1">
      ⏱️ {service.duration} min
    </p>
  )}

</div>

        {/* Benefits */}
        {benefitsArray.length > 0 && (
          <div className="mb-3">
            <div className="flex flex-wrap gap-1">
              {benefitsArray.slice(0, 2).map((benefit, idx) => (
                <span
                  key={idx}
                  className="text-xs bg-gray-100 text-gray-700 px-1.5 py-0.5 rounded"
                >
                  {benefit}
                </span>
              ))}
              {benefitsArray.length > 2 && (
                <span className="text-xs text-gray-500">
                  +{benefitsArray.length - 2}
                </span>
              )}
            </div>
          </div>
        )}

        {/* Action Buttons */}
        <div className="flex gap-2">
          <button
            onClick={() => onEdit(service)}
            className="flex-1 flex items-center justify-center gap-1 bg-blue-500 hover:bg-blue-600 text-white py-1.5 text-xs rounded transition"
          >
            <Edit className="w-3 h-3" />
            Edit
          </button>
          <button
            onClick={() => onDelete(service.id)}
            className="flex-1 flex items-center justify-center gap-1 bg-red-500 hover:bg-red-600 text-white py-1.5 text-xs rounded transition"
          >
            <Trash2 className="w-3 h-3" />
            Delete
          </button>
        </div>
      </div>
    </div>
  );
}
