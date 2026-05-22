export default function GiftForm({
  form,
  setForm,
  imageFile,
  setImageFile,
  editingId,
  handleSubmit,
  handleCancel
}) {
  const stockOptions = ['in-stock', 'low-stock', 'out-of-stock'];

  return (
    <div className="max-w-3xl mx-auto bg-white rounded-3xl shadow-xl p-8">
      <form onSubmit={handleSubmit} className="space-y-5">
        <input
          type="text"
          placeholder="Gift Set Name"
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

        <textarea
          placeholder="Items included (separate by comma or new line)"
          rows="4"
          value={form.items}
          className="w-full p-4 border rounded-2xl focus:ring-2 focus:ring-[#d4a5a5] focus:outline-none"
          onChange={(e) => setForm({ ...form, items: e.target.value })}
        />

        <div className="grid grid-cols-2 gap-4">
          <input
            type="number"
            placeholder="Original Price"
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
        </div>

        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="block mb-2 font-medium">Stock Status</label>
            <select
              value={form.stock}
              className="w-full p-4 border rounded-2xl focus:ring-2 focus:ring-[#d4a5a5] focus:outline-none"
              onChange={(e) => setForm({ ...form, stock: e.target.value })}
            >
              {stockOptions.map((opt) => (
                <option key={opt} value={opt}>
                  {opt === 'in-stock' ? 'In Stock' : opt === 'low-stock' ? 'Low Stock' : 'Out of Stock'}
                </option>
              ))}
            </select>
          </div>

          <div className="flex items-end">
            <label className="flex items-center gap-3 cursor-pointer p-4 border rounded-2xl w-full hover:bg-gray-50">
              <input
                type="checkbox"
                checked={form.isNewArrival}
                onChange={(e) => setForm({ ...form, isNewArrival: e.target.checked })}
                className="w-5 h-5 accent-[#d4a5a5]"
              />
              <span className="font-medium">Mark as New Arrival</span>
            </label>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-4">
          <input
            type="number"
            placeholder="Rating (0-5)"
            min="0"
            max="5"
            step="0.1"
            value={form.rating}
            className="w-full p-4 border rounded-2xl focus:ring-2 focus:ring-[#d4a5a5] focus:outline-none"
            onChange={(e) => setForm({ ...form, rating: e.target.value })}
          />

        
        </div>

        <div>
          <label className="block mb-2 font-medium">Gift Set Image</label>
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

        <div className="flex gap-4">
          <button
            type="submit"
            className="flex-1 bg-[#d4a5a5] hover:bg-[#c19595] text-white py-4 rounded-full shadow-lg transition"
          >
            {editingId ? "Update Gift" : "Add Gift"}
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
