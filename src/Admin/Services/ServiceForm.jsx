export default function ServiceForm({
  form,
  setForm,
  imageFile,
  setImageFile,
  editingId,
  handleSubmit,
  handleCancel
}) {
  return (
    <div className="max-w-3xl mx-auto bg-white rounded-3xl shadow-xl p-8">
      <form onSubmit={handleSubmit} className="space-y-5">
        <input
          type="text"
          placeholder="Service Name"
          required
          value={form.name}
          className="w-full p-4 border rounded-2xl focus:ring-2 focus:ring-[#d4a5a5] focus:outline-none"
          onChange={(e) => setForm({ ...form, name: e.target.value })}
        />

        <textarea
          placeholder="Description"
          rows="4"
          value={form.description}
          className="w-full p-4 border rounded-2xl focus:ring-2 focus:ring-[#d4a5a5] focus:outline-none"
          onChange={(e) => setForm({ ...form, description: e.target.value })}
        />

        <div>
          <label className="block mb-2 font-medium">Category</label>
          <div className="flex gap-6">
            {["spa", "cosmetics", "grooming"].map((cat) => (
              <label key={cat} className="flex items-center gap-2 cursor-pointer">
                <input
                  type="radio"
                  name="category"
                  value={cat}
                  checked={form.category === cat}
                  onChange={(e) => setForm({ ...form, category: e.target.value })}
                />
                <span>
                  {cat === "spa"
                    ? "Spa & Wellness"
                    : cat === "cosmetics"
                    ? "Cosmetics"
                    : "Grooming"}
                </span>
              </label>
            ))}
          </div>
        </div>

        {(form.category === "spa" || form.category === "grooming") && (
          <input
            type="number"
            placeholder="Duration (minutes)"
            value={form.duration}
            className="w-full p-4 border rounded-2xl focus:ring-2 focus:ring-[#d4a5a5] focus:outline-none"
            onChange={(e) => setForm({ ...form, duration: e.target.value })}
          />
        )}

        <input
          type="number"
          placeholder="Price"
          required
          value={form.price}
          className="w-full p-4 border rounded-2xl focus:ring-2 focus:ring-[#d4a5a5] focus:outline-none"
          onChange={(e) => setForm({ ...form, price: e.target.value })}
        />

        <input
          type="number"
          placeholder="Discount Price (optional)"
          value={form.discountPrice}
          className="w-full p-4 border rounded-2xl focus:ring-2 focus:ring-[#d4a5a5] focus:outline-none"
          onChange={(e) => setForm({ ...form, discountPrice: e.target.value })}
        />

        <div>
          <label className="block mb-2 font-medium">Service Image</label>
          {form.image && !imageFile && (
            <p className="text-sm text-gray-600 mb-2">Current: {form.image}</p>
          )}
          {imageFile && (
            <p className="text-sm text-blue-600 mb-2">📁 {imageFile.name}</p>
          )}
          <input
            type="file"
            accept="image/*"
            className="w-full p-4 border rounded-2xl focus:ring-2 focus:ring-[#d4a5a5] focus:outline-none"
            onChange={(e) => {
              if (e.target.files && e.target.files[0]) {
                setImageFile(e.target.files[0]);
              }
            }}
          />
        </div>

        <input
          type="text"
          placeholder="Benefits (comma separated)"
          value={form.benefits}
          className="w-full p-4 border rounded-2xl focus:ring-2 focus:ring-[#d4a5a5] focus:outline-none"
          onChange={(e) => setForm({ ...form, benefits: e.target.value })}
        />

        <div className="flex gap-4">
          <button
            type="submit"
            className="flex-1 bg-[#d4a5a5] hover:bg-[#c19595] text-white py-4 rounded-full shadow-lg transition"
          >
            {editingId ? "Update Service" : "Add Service"}
          </button>
          <button
            type="button"
            onClick={handleCancel}
            className="flex-1 bg-gray-400 hover:bg-gray-500 text-white py-4 rounded-full shadow-lg transition"
          >
            Cancel
          </button>
        </div>
      </form>
    </div>
  );
}
