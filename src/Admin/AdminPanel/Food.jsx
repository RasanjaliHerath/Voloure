import React, { useEffect, useState } from "react";

export default function Food({ type = "fastFood", externalQuery, onCounts }) {
  const [items, setItems] = useState([]);
  const [query, setQuery] = useState("");
  const [page, setPage] = useState(1);
  const [pageSize] = useState(6);
  const [total, setTotal] = useState(0);
  const [loading, setLoading] = useState(false);
  const [showForm, setShowForm] = useState(false);
  const [editing, setEditing] = useState(null);
  const [toast, setToast] = useState(null);
// somewhere near top of component render (inside function before return)
const numericTotal = Number(total || 0);
const totalPages = Math.max(1, Math.ceil(numericTotal / pageSize));


  const endpoint = "http://localhost/swigo/foods.php";

  useEffect(() => {
    if (externalQuery !== undefined && externalQuery !== null) {
      setQuery(externalQuery);
      setPage(1);
    }
  }, [externalQuery]);

  useEffect(() => {
    fetchList();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [query, page, type]);

  useEffect(() => {
  const tp = Math.max(1, Math.ceil((Number(total) || 0) / pageSize));
  if (page > tp) {
    setPage(tp); // triggers fetchList() automatically
  }
  // eslint-disable-next-line react-hooks/exhaustive-deps
}, [total, pageSize]);


  // Notify parent with total count for this category
// Only call onCounts after actions that change the list
const notifyCountChange = (newTotal) => {
  if (typeof onCounts === "function") {
    let categoryKey = "";
    const t = type.toLowerCase();
    if (t === "fastfood") categoryKey = "fastFood";
    else if (t === "casualdining") categoryKey = "casualDining";
    else if (t === "cafebakery") categoryKey = "cafes";

    onCounts(newTotal, categoryKey);
  }
};




  const showMsg = (msg, kind = "success") => {
    setToast({ msg, kind });
    setTimeout(() => setToast(null), 3000);
  };

async function fetchList() {
  setLoading(true);
  try {
    const url = new URL(endpoint, window.location.origin);
    url.searchParams.set("section", type);
    url.searchParams.set("query", query || "");
    url.searchParams.set("page", String(page));
    url.searchParams.set("pageSize", String(pageSize));

    const res = await fetch(url.toString());
    if (!res.ok) throw new Error("Failed to fetch items");

    const text = await res.text();
    const json = text ? JSON.parse(text) : {};
    
    const serverTotal = json.total ?? (Array.isArray(json.items) ? json.items.length : 0);

    setItems(json.items || []);
    setTotal(Number(serverTotal));
    notifyCountChange(serverTotal);

    // optional: if page > totalPages, reset page
    const tp = Math.max(1, Math.ceil(Number(serverTotal) / pageSize));
    if (page > tp) setPage(tp);

  } catch (err) {
    console.error(err);
    setItems([]);
    setTotal(0);
  } finally {
    setLoading(false);
  }
}


  async function handleCreate(payload) {
    setLoading(true);
    try {
      let res;
      if (payload.file) {
        // send multipart form if file is present
        const formData = new FormData();
        formData.append("section", type);
        Object.entries(payload).forEach(([k, v]) => {
          if (v !== undefined && v !== null) formData.append(k, v);
        });
        res = await fetch(endpoint, { method: "POST", body: formData });
      } else {
        const body = { ...payload, section: type };
        res = await fetch(endpoint, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(body),
        });
      }
      if (!res.ok) throw new Error("Create failed");
      showMsg("Created", "success");
      setPage(1);
      fetchList();
    } catch (err) {
      console.error(err);
      showMsg("Create failed", "error");
    } finally {
      setLoading(false);
      setShowForm(false);
    }
  }

async function handleUpdate(id, payload) {
  setLoading(true);
  try {
    const formData = new FormData();
    formData.append("id", id);
    formData.append("section", type);
    Object.entries(payload).forEach(([k, v]) => {
      if (v !== undefined && v !== null) formData.append(k, v);
    });

    const res = await fetch(endpoint, { method: "POST", body: formData });
    if (!res.ok) throw new Error("Update failed");

    showMsg("Updated", "success");
    fetchList();
  } catch (err) {
    console.error(err);
    showMsg("Update failed", "error");
  } finally {
    setLoading(false);
    setShowForm(false);
    setEditing(null);
  }
}


  async function handleDelete(id) {
    if (!confirm("Delete this item?")) return;
    setLoading(true);
    try {
      const res = await fetch(endpoint + `?id=${id}`, { method: "DELETE" });
      if (!res.ok) throw new Error("Delete failed");
      showMsg("Deleted", "success");
      fetchList();
    } catch (err) {
      console.error(err);
      showMsg("Delete failed", "error");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div>
      <div className="bg-white p-4 rounded-md shadow">
        <div className="flex items-center justify-between mb-4">
          <div>
            <h2 className="text-lg font-semibold capitalize">{type.replace(/([A-Z])/g, " $1")}</h2>
            <div className="text-xs text-slate-500">Manage items: add, edit, delete, search and filter</div>
          </div>

          <div className="flex items-center gap-3">
            <input value={query} onChange={(e) => { setQuery(e.target.value); setPage(1); }} placeholder="Search by name, desc or category" className="border rounded-md px-3 py-2" />
            <button onClick={() => { setEditing(null); setShowForm(true); }} className="bg-gradient-to-r from-orange-500 to-rose-500 text-white px-3 py-2 rounded-md">+ Add</button>
          </div>
        </div>

        {loading ? (
          <div className="text-center py-8">Loading...</div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-sm table-auto">
             <thead>
  <tr className="text-left text-slate-500">
    <th className="py-2">Image</th>
    <th className="py-2">Food Name</th>
    <th className="py-2">Price</th>
    <th className="py-2">Original Price</th>
    <th className="py-2">Offer Label</th>
    <th className="py-2">Type</th>
    <th className="py-2">Subcategory</th>
    <th className="py-2">Description</th> {/* Added */}
    <th className="py-2">Actions</th>
  </tr>
</thead>

              <tbody>
  {(items || []).map((it) => (
    <tr key={it.id} className="border-t">
      <td className="py-2">
        <div className="h-12 w-12 bg-slate-100 rounded overflow-hidden flex items-center justify-center">
          {it.image ? (
            <img 
              src={it.image ? `http://localhost/swigo/${it.image.replace(/ /g, '%20')}` : '/placeholder.png'} 
              alt={it.title || it.name} 
              className="h-full w-full object-cover" 
            />
          ) : (
            <div className="text-xs text-slate-400">No image</div>
          )}
        </div>
      </td>
      <td className="py-2">{it.title || it.name}</td>
      <td className="py-2">{it.price ? `Rs. ${it.price}` : it.discount ? `${it.discount}%` : "-"}</td>
      <td className="py-2">{it.originalPrice ? (<span className="text-sm text-slate-400 line-through mr-2">Rs. {it.originalPrice}</span>) : ("-")}</td>
      <td className="py-2">{it.offerLabel ? (<span className="text-xs bg-yellow-100 px-2 py-1 rounded">{it.offerLabel}</span>) : "-"}</td>
      <td className="py-2">{it.type || "-"}</td>
      <td className="py-2">{it.specialType || it.subcategory || "Regular"}</td>
      <td className="py-2">{it.description || "-"}</td> {/* Added */}
      <td className="py-2">
        <div className="flex items-center gap-2">
          <button onClick={() => { setEditing(it); setShowForm(true); }} className="px-3 py-1 rounded bg-gradient-to-r from-orange-400 to-rose-400 text-white text-sm">Edit</button>
          <button onClick={() => handleDelete(it.id)} className="px-3 py-1 rounded bg-red-800 text-white text-sm">Delete</button>
        </div>
      </td>
    </tr>
  ))}
</tbody>

            </table>
          </div>
        )}

      <div className="flex items-center justify-between mt-4">
  <div className="text-sm text-slate-600">Showing {numericTotal} results</div>
  <div className="flex items-center gap-2">
    <button
      onClick={() => setPage((p) => Math.max(1, p - 1))}
      className="px-3 py-1 border rounded"
      disabled={page <= 1}
    >
      Prev
    </button>

    <div className="px-3 py-1">{page} / {totalPages}</div>

    <button
      onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
      className="px-3 py-1 border rounded"
      disabled={page >= totalPages}
    >
      Next
    </button>
  </div>
</div>

      </div>

      {showForm && (
        <Modal onClose={() => { setShowForm(false); setEditing(null); }}>
          <FoodForm initialData={editing} onClose={() => { setShowForm(false); setEditing(null); }} onSubmit={async (form) => {
            try {
              if (editing) {
                await handleUpdate(editing.id, form);
              } else {
                await handleCreate(form);
              }
            } catch (err) {
              console.error(err);
            }
          }} />
        </Modal>
      )}

      {toast && (<div className={`fixed right-4 bottom-4 px-4 py-3 rounded-md shadow ${toast.kind === "success" ? "bg-emerald-500 text-white" : "bg-rose-500 text-white"}`}>{toast.msg}</div>)}
    </div>
  );
}

function Modal({ children, onClose }) {
  useEffect(() => {
    if (typeof document !== "undefined") {
      const prev = document.body.style.overflow;
      document.body.style.overflow = "hidden";
      const handleKey = (e) => { if (e.key === "Escape") onClose(); };
      if (typeof window !== "undefined") window.addEventListener("keydown", handleKey);
      return () => { if (typeof window !== "undefined") window.removeEventListener("keydown", handleKey); document.body.style.overflow = prev; };
    }
    return undefined;
  }, [onClose]);

  const wrapperOnClose = () => onClose();

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center">
      <div className="absolute inset-0 bg-black/50" onClick={wrapperOnClose} />
      <div className="relative z-10 w-full max-w-3xl mx-4">
        <div className="bg-white rounded-md shadow-lg p-4 max-h-[85vh] overflow-auto">{children}</div>
      </div>
    </div>
  );
}

export function FoodForm({ initialData = null, onClose, onSubmit }) {
  const [form, setForm] = useState({
    title: "",
    subtitle: "",
    image: "",
    description: "",
    price: "",
    originalPrice: "",
    label: "",
    isSignature: false,
    isFavourite: false,
    specialType: "regular",
    file: null,
  });

useEffect(() => {
  if (initialData) {
    setForm({
      title: initialData.title || initialData.name || "",
      subtitle: initialData.subtitle || "",
      image: initialData.image || "",
      description: initialData.description || "",
      price: initialData.price || "",
      originalPrice: initialData.originalPrice || "",
      label: initialData.offerLabel || "",
      isSignature: initialData.type?.includes("Signature Dish") || false,
      isFavourite: initialData.type?.includes("Customer Favourite") || false,
      specialType: (initialData.subcategory || "regular").toLowerCase(),
      file: null,
    });
  } else {
    setForm({
      title: "",
      subtitle: "",
      image: "",
      description: "",
      price: "",
      originalPrice: "",
      label: "",
      isSignature: false,
      isFavourite: false,
      specialType: "regular",
      file: null,
    });
  }
}, [initialData]);


  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setForm({ ...form, [name]: type === "checkbox" ? checked : value });
  };

  const [isSubmitting, setIsSubmitting] = useState(false);

  const submitWrapper = async (e) => {
    e.preventDefault();
    try {
      setIsSubmitting(true);
      const res = onSubmit(form);
      if (res && typeof res.then === "function") await res;
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <form onSubmit={submitWrapper} className="border rounded-md p-4 mb-4 bg-orange-50">
      <div className="flex justify-between items-center mb-3">
        <h3 className="font-semibold text-lg">Add / Edit Food Item</h3>
        <button type="button" onClick={onClose} className="text-red-600 font-medium">✕ Close</button>
      </div>

      <div className="grid md:grid-cols-2 gap-4">
        <div>
          <label className="block text-sm mb-1">Image</label>
          <input
            type="file"
            accept="image/*"
            onChange={(e) => {
              const file = e.target.files[0];
              setForm({ ...form, file });
            }}
            className="border rounded px-3 py-2 w-full"
          />
          {form.file ? (
            <div className="text-xs mt-1 text-green-600">{form.file.name}</div>
          ) : form.image ? (
            <img src={form.image} alt="Preview" className="h-16 mt-2 rounded" />
          ) : null}
        </div>

        <input name="title" placeholder="Food Name" value={form.title} onChange={handleChange} className="border rounded px-3 py-2" />
        <input name="label" placeholder="Offer Label (optional)" value={form.label} onChange={handleChange} className="border rounded px-3 py-2" />
        <input name="price" placeholder="Price" value={form.price} onChange={handleChange} className="border rounded px-3 py-2" />
        <input name="originalPrice" placeholder="Original Price (optional)" value={form.originalPrice} onChange={handleChange} className="border rounded px-3 py-2" />
      </div>

      <textarea name="description" placeholder="Description" value={form.description} onChange={handleChange} className="border rounded px-3 py-2 mt-3 w-full" />

      <div className="flex flex-wrap gap-4 mt-3">
        <label className="flex items-center gap-2">
          <input type="checkbox" name="isSignature" checked={form.isSignature} onChange={handleChange} />
          Signature Dish
        </label>
        <label className="flex items-center gap-2">
          <input type="checkbox" name="isFavourite" checked={form.isFavourite} onChange={handleChange} />
          Customer Favourite
        </label>
      </div>

      <div className="flex gap-4 mt-3">
        <label className="flex items-center gap-2">
          <input type="radio" name="specialType" value="special" checked={form.specialType === "special"} onChange={handleChange} />
          Special
        </label>
        <label className="flex items-center gap-2">
          <input type="radio" name="specialType" value="regular" checked={form.specialType === "regular"} onChange={handleChange} />
          Regular
        </label>
      </div>

      <button type="submit" disabled={isSubmitting} className={`mt-4 bg-gradient-to-r from-orange-500 to-rose-500 text-white px-4 py-2 rounded-md ${isSubmitting ? 'opacity-60 cursor-not-allowed' : ''}`}>
        {isSubmitting ? 'Saving...' : 'Save'}
      </button>
    </form>
  );
}
