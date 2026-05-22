export default function ProductForm({
  form,
  setForm,
  imageFile,
  setImageFile,
  editingId,
  handleSubmit,
  handleCancel
}) {
  const categories = ['skincare', 'makeup', 'fragrance', 'haircare', 'bodycare'];
  const stockOptions = ['in-stock', 'low-stock', 'out-of-stock'];

  return (
    <div className="max-w-3xl mx-auto bg-white rounded-3xl shadow-xl p-8">
      <form onSubmit={handleSubmit} className="space-y-5">

        {/* NAME + RATING */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="md:col-span-2">
            <label className="block mb-2 font-medium">Product Name</label>
            <input
              type="text"
              required
              value={form.name}
              placeholder="e.g. Radiant Glow Serum"
              className="w-full p-4 border rounded-2xl"
              onChange={(e) => setForm({ ...form, name: e.target.value })}
            />
          </div>

          <div>
            <label className="block mb-2 font-medium">Rating</label>
            <input
              type="number"
              min="0"
              max="5"
              step="0.1"
              value={form.rating}
              className="w-full p-4 border rounded-2xl"
              onChange={(e) => setForm({ ...form, rating: e.target.value })}
            />
          </div>
        </div>

        {/* CATEGORY */}
        <div>
          <label className="block mb-2 font-medium">Category</label>
          <select
            value={form.category}
            required
            className="w-full p-4 border rounded-2xl"
            onChange={(e) => setForm({ ...form, category: e.target.value })}
          >
            {categories.map((cat) => (
              <option key={cat} value={cat}>
                {cat.charAt(0).toUpperCase() + cat.slice(1)}
              </option>
            ))}
          </select>
        </div>

        {/* PRICES */}
        <div className="grid grid-cols-2 gap-4">
          <input
            type="number"
            required
            placeholder="Original Price"
            value={form.price}
            className="w-full p-4 border rounded-2xl"
            onChange={(e) => setForm({ ...form, price: e.target.value })}
          />

          <input
            type="number"
            placeholder="Discount Price (optional)"
            value={form.discountPrice}
            className="w-full p-4 border rounded-2xl"
            onChange={(e) => setForm({ ...form, discountPrice: e.target.value })}
          />
        </div>

        {/* STOCK + NEW ARRIVAL */}
        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="block mb-2 font-medium">Stock Status</label>
            <select
              value={form.stock}
              className="w-full p-4 border rounded-2xl"
              onChange={(e) => setForm({ ...form, stock: e.target.value })}
            >
              {stockOptions.map((opt) => (
                <option key={opt} value={opt}>
                  {opt === 'in-stock'
                    ? 'In Stock'
                    : opt === 'low-stock'
                    ? 'Low Stock'
                    : 'Out of Stock'}
                </option>
              ))}
            </select>
          </div>

          <div className="flex items-end">
            <label className="flex items-center gap-3 p-4 border rounded-2xl w-full cursor-pointer">
              <input
                type="checkbox"
                checked={form.isNewArrival}
                onChange={(e) =>
                  setForm({ ...form, isNewArrival: e.target.checked })
                }
              />
              <span>New Arrival</span>
            </label>
          </div>
        </div>

        {/* IMAGE */}
        <div>
          <label className="block mb-2 font-medium">Product Image</label>

          {/* Existing image */}
          {form.image && !imageFile && (
            <img
              src={`http://localhost/valoure/${form.image}`}
              alt="preview"
              className="w-24 h-24 object-cover mb-2 rounded"
            />
          )}

          {/* New image preview */}
          {imageFile && (
            <img
              src={URL.createObjectURL(imageFile)}
              alt="preview"
              className="w-24 h-24 object-cover mb-2 rounded"
            />
          )}

          <input
            type="file"
            accept="image/*"
            className="w-full p-4 border rounded-2xl"
            onChange={(e) => {
              if (e.target.files && e.target.files[0]) {
                setImageFile(e.target.files[0]);
              }
            }}
          />
        </div>

        {/* BUTTONS */}
        <div className="flex gap-4">
          <button
            type="submit"
            className="flex-1 bg-pink-500 text-white py-3 rounded-full"
          >
            {editingId ? "Update Product" : "Add Product"}
          </button>

          <button
            type="button"
            onClick={handleCancel}
            className="flex-1 bg-gray-400 text-white py-3 rounded-full"
          >
            Cancel
          </button>
        </div>

      </form>
    </div>
  );
}