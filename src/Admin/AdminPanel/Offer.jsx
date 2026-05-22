import React, { useEffect, useState } from "react";

const CATEGORY_OPTIONS = [
  { value: "specialoffer", label: "Special Offers" },
  { value: "fastfood", label: "Fast Food Offers" },
  { value: "casualdining", label: "Casual Dining Offers" },
  { value: "cafesbakeries", label: "Cafés & Bakeries Offers" }
];

export default function Offer({ externalQuery, onCounts }) {
  const [items, setItems] = useState([]);
  const [query, setQuery] = useState("");
  const [page, setPage] = useState(1);
  const [pageSize] = useState(6);
  const [total, setTotal] = useState(0);
  const [loading, setLoading] = useState(false);
  const [showForm, setShowForm] = useState(false);
  const [editing, setEditing] = useState(null);
  const [toast, setToast] = useState(null);
  const endpoint = "http://localhost/swigo/offers.php";

  // somewhere near top of component render (inside function before return)
const numericTotal = Number(total || 0);
const totalPages = Math.max(1, Math.ceil(numericTotal / pageSize));


  useEffect(() => {
    if (externalQuery !== undefined && externalQuery !== null) {
      setQuery(externalQuery);
      setPage(1);
    }
  }, [externalQuery]);

  useEffect(() => { fetchList(); }, [query, page]);
  useEffect(() => { if (typeof onCounts === "function") onCounts("offers", total); }, [total]);

  useEffect(() => {
  const tp = Math.max(1, Math.ceil((Number(total) || 0) / pageSize));
  if (page > tp) {
    setPage(tp); // triggers fetchList() automatically
  }
  // eslint-disable-next-line react-hooks/exhaustive-deps
}, [total, pageSize]);


  const showMsg = (m, k = "success") => { setToast({ msg: m, k }); setTimeout(() => setToast(null), 3000); };

async function fetchList() {
  setLoading(true);
  try {
    const url = new URL(endpoint, window.location.origin);
    url.searchParams.set("query", query || "");
    url.searchParams.set("page", String(page));
    url.searchParams.set("pageSize", String(pageSize));

    const res = await fetch(url.toString());
    if (!res.ok) throw new Error("Failed");
    const text = await res.text();
    const json = text ? JSON.parse(text) : [];
    
    const fetchedItems = json.items || json || [];
    const fetchedTotal = json.total ?? fetchedItems.length;

    setItems(fetchedItems);
    setTotal(fetchedTotal);
// inside fetchList(), after parsing json:
setItems(json.items || json || []);
// prefer numeric total from server
const serverTotal = json.total ?? (Array.isArray(json.items) ? json.items.length : (Array.isArray(json) ? json.length : 0));
setTotal(Number(serverTotal || 0));

    // Pass total count to parent
    if (typeof onCounts === "function") onCounts(fetchedTotal);

  } catch (err) {
    console.error(err);
    showMsg("Error loading offers", "error");
    setItems([]);
    setTotal(0);
    if (typeof onCounts === "function") onCounts(0);
  } finally {
    setLoading(false);
  }
}


  async function uploadImage(file) {
    try {
      const fd = new FormData(); fd.append("image", file);
      const res = await fetch("/src/Admin/upload.php", { method: "POST", body: fd });
      if (!res.ok) throw new Error("Upload failed");
      const json = await res.json(); return json.url;
    } catch (err) { console.warn(err); return null; }
  }

async function handleCreate(payload) {
  setLoading(true);
  try {
    const body = { ...payload };
    if (payload.file) {
      const url = await uploadImage(payload.file);
      if (url) body.image = url;
      delete body.file;
    }
    const res = await fetch(endpoint, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(body) });
    if (!res.ok) throw new Error("Create failed");
    showMsg("Offer created", "success");
    setPage(1);
    await fetchList(); // <-- updates total count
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
    const body = { ...payload, id };
    if (payload.file) {
      const url = await uploadImage(payload.file);
      if (url) body.image = url;
      delete body.file;
    }
    const res = await fetch(endpoint, { method: "PUT", headers: { "Content-Type": "application/json" }, body: JSON.stringify(body) });
    if (!res.ok) throw new Error("Update failed");
    showMsg("Offer updated", "success");
    await fetchList(); // <-- updates total count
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
  if (!confirm("Delete this offer?")) return;
  setLoading(true);
  try {
    const res = await fetch(endpoint, { method: "DELETE", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ id }) });
    if (!res.ok) throw new Error("Delete failed");
    showMsg("Deleted", "success");
    await fetchList(); // <-- updates total count
  } catch (err) {
    console.error(err);
    showMsg("Delete failed", "error");
  } finally {
    setLoading(false);
  }
}


  const getCategoryLabel = (value) => CATEGORY_OPTIONS.find(c => c.value === value)?.label || "General Offers";

  return (
    <div>
      <div className="bg-white p-4 rounded-md shadow">
        <div className="flex items-center justify-between mb-4">
          <div>
            <h2 className="text-lg font-semibold">Offers</h2>
            <div className="text-xs text-slate-500">Create and manage promotional offers</div>
          </div>
          <div className="flex items-center gap-3">
            <input value={query} onChange={(e) => { setQuery(e.target.value); setPage(1); }} placeholder="Search offers" className="border rounded-md px-3 py-2" />
            <button onClick={() => { setEditing(null); setShowForm(true); }} className="bg-gradient-to-r from-orange-500 to-rose-500 text-white px-3 py-2 rounded-md">+ Add Offer</button>
          </div>
        </div>

        {loading ? (<div className="py-8 text-center">Loading...</div>) : (
          <div className="overflow-x-auto">
            <table className="w-full text-sm table-auto">
              <thead>
                <tr className="text-left text-slate-500">
                  <th className="py-2">Title</th>
                  <th className="py-2">Subtitle</th>
                  <th className="py-2">Price</th>
                  <th className="py-2">Short Description</th>
                  <th className="py-2">Offer Category</th>
                  <th className="py-2">Actions</th>
                </tr>
              </thead>
              <tbody>
                {(items || []).map(it => (
                  <tr key={it.id} className="border-t">
                    <td className="py-2">{it.title || "-"}</td>
                    <td className="py-2">{it.subtitle || "-"}</td>
                    <td className="py-2">{it.price ? `Rs.${it.price}` : it.discount ? `${it.discount}%` : "-"}</td>
                    <td className="py-2">{it.description || it.shortDescription || "-"}</td>
                    <td className="py-2">{getCategoryLabel(it.category)}</td>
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
          <OfferForm
            initialData={editing}
            onClose={() => { setShowForm(false); setEditing(null); }}
            onSubmit={async form => {
              try { if (editing) await handleUpdate(editing.id, form); else await handleCreate(form); }
              catch (err) { console.error(err); }
            }}
          />
        </Modal>
      )}

      {toast && (
        <div className={`fixed right-4 bottom-4 px-4 py-3 rounded-md shadow ${toast.k === "success" ? "bg-emerald-500 text-white" : "bg-rose-500 text-white"}`}>{toast.msg}</div>
      )}
    </div>
  );
}

function Modal({ children, onClose }) {
  useEffect(() => {
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const handleKey = e => { if (e.key === "Escape") onClose(); };
    window.addEventListener("keydown", handleKey);
    return () => { window.removeEventListener("keydown", handleKey); document.body.style.overflow = prev; };
  }, [onClose]);

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center">
      <div className="absolute inset-0 bg-black/50" onClick={onClose} />
      <div className="relative z-10 w-full max-w-3xl mx-4">
        <div className="bg-white rounded-md shadow-lg p-4 max-h-[85vh] overflow-auto">{children}</div>
      </div>
    </div>
  );
}

export function OfferForm({ initialData = null, onClose, onSubmit }) {
  const [form, setForm] = useState({
    title: "",
    subtitle: "",
    price: "",
    description: "",
    category: "specialoffer",
    file: null
  });

  useEffect(() => { if (initialData) setForm({ ...form, ...initialData }); }, [initialData]);

  const handleChange = (e) => {
    const { name, value, type, files } = e.target;
    if (type === "file") setForm({ ...form, file: files[0] });
    else setForm({ ...form, [name]: value });
  };

  const [isSubmitting, setIsSubmitting] = useState(false);

  const submitWrapper = async (e) => {
    e.preventDefault();
    try { setIsSubmitting(true); const res = onSubmit(form); if (res && typeof res.then === "function") await res; }
    finally { setIsSubmitting(false); }
  };

  return (
    <form onSubmit={submitWrapper} className="border rounded-md p-4 mb-4 bg-orange-50">
      <div className="flex justify-between items-center mb-3">
        <h3 className="font-semibold text-lg">Add / Edit Offer</h3>
        <button type="button" onClick={onClose} className="text-red-600 font-medium">✕ Close</button>
      </div>

      <div className="grid md:grid-cols-2 gap-4">
        <input name="title" placeholder="Title" value={form.title} onChange={handleChange} className="border rounded px-3 py-2" />
        <input name="subtitle" placeholder="Subtitle" value={form.subtitle} onChange={handleChange} className="border rounded px-3 py-2" />
        <input name="price" placeholder="Price (optional)" value={form.price} onChange={handleChange} className="border rounded px-3 py-2" />
      </div>

      <textarea name="description" placeholder="Short Description" value={form.description} onChange={handleChange} className="border rounded px-3 py-2 mt-3 w-full" />

      <div className="mt-3">
        <label className="text-xs">Offer Category</label>
        <select name="category" value={form.category} onChange={handleChange} className="w-full border rounded px-2 py-2 mt-1">
          {CATEGORY_OPTIONS.map(c => <option key={c.value} value={c.value}>{c.label}</option>)}
        </select>
      </div>

      <button type="submit" disabled={isSubmitting} className={`mt-4 bg-gradient-to-r from-orange-500 to-rose-500 text-white px-4 py-2 rounded-md ${isSubmitting ? 'opacity-60 cursor-not-allowed' : ''}`}>
        {isSubmitting ? 'Saving...' : 'Save'}
      </button>
    </form>
  );
}
