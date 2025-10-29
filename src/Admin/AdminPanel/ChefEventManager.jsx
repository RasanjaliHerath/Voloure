import React, { useEffect, useState } from "react";

export default function ChefEventmanager({ externalQuery, onCounts }) {
  const [items, setItems] = useState([]);
  const [query, setQuery] = useState("");
  const [page, setPage] = useState(1);
  const [pageSize] = useState(6);
  const [total, setTotal] = useState(0);
  const [loading, setLoading] = useState(false);
  const [showForm, setShowForm] = useState(false);
  const [editing, setEditing] = useState(null);
  const endpoint = "http://localhost/swigo/chefeventmanager.php";
  const [toast, setToast] = useState(null);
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
  useEffect(() => { if (typeof onCounts === "function") onCounts("chefs", total); }, [total]);


  useEffect(() => {
  const tp = Math.max(1, Math.ceil((Number(total) || 0) / pageSize));
  if (page > tp) {
    setPage(tp); // triggers fetchList() automatically
  }
  // eslint-disable-next-line react-hooks/exhaustive-deps
}, [total, pageSize]);


  const showMsg = (m, k = "success") => { 
    setToast({ msg: m, k });
    setTimeout(() => setToast(null), 3000);
  };

  async function fetchList() {
    setLoading(true);
    try {
      const url = new URL(endpoint, window.location.origin);
      url.searchParams.set("query", query || "");
      url.searchParams.set("page", String(page));
      url.searchParams.set("pageSize", String(pageSize));
      const res = await fetch(url.toString());
      if (!res.ok) {
        const txt = await res.text();
        console.error('Non-OK response:', res.status, txt);
        throw new Error('Failed');
      }
      const text = await res.text();
      let json;
      try { json = text ? JSON.parse(text) : {}; } catch (err) { console.error('Invalid JSON', text); throw new Error('Invalid JSON'); }
      setItems(json.items || json || []);
      setTotal(json.total ?? (json.items ? json.items.length : (Array.isArray(json) ? json.length : 0)));
      // inside fetchList(), after parsing json:
setItems(json.items || json || []);
// prefer numeric total from server
const serverTotal = json.total ?? (Array.isArray(json.items) ? json.items.length : (Array.isArray(json) ? json.length : 0));
setTotal(Number(serverTotal || 0));

    } catch (err) {
      console.error(err);
      showMsg("Error loading staff", "error");
      setItems([]);
      setTotal(0);
    } finally { setLoading(false); }
  }



 async function handleCreate(payload) {
  setLoading(true);
  try {
    const formData = new FormData();

    // Append text fields
    ["name","position","major_in","email","phonenumber","description","isChef","isEvent"].forEach(key => {
      if (payload[key] !== undefined) formData.append(key, payload[key]);
    });

    // Append image if a new file is selected
    if (payload.file) {
      formData.append("image", payload.file);
    } else if (payload.image) {
      // keep existing image path for database
      formData.append("image", payload.image);
    }

    const res = await fetch(endpoint, { method: "POST", body: formData });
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

    // Append ID for backend reference
    formData.append("id", id);

    // Append text fields
    ["name","position","major_in","email","phonenumber","description","isChef","isEvent"].forEach(key => {
      if (payload[key] !== undefined) formData.append(key, payload[key]);
    });

    // Append image if a new file is selected
    if (payload.file) {
      formData.append("image", payload.file);
    } else if (payload.image) {
      formData.append("image", payload.image); // retain old image path
    }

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
    if (!confirm("Delete this staff?")) return; 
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
            <h2 className="text-lg font-semibold">Chefs & Event Managers</h2>
            <div className="text-xs text-slate-500">Add and manage chefs & event staff</div>
          </div>
          <div className="flex items-center gap-3">
            <input 
              value={query} 
              onChange={(e) => { setQuery(e.target.value); setPage(1); }} 
              placeholder="Search staff" 
              className="border rounded-md px-3 py-2" 
            />
            <button 
              onClick={() => { setEditing(null); setShowForm(true); }} 
              className="bg-gradient-to-r from-orange-500 to-rose-500 text-white px-3 py-2 rounded-md"
            >
              + Add Person
            </button>
          </div>
        </div>

        {loading ? (
          <div className="py-8 text-center">Loading...</div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-sm table-auto">
              <thead>
                <tr className="text-left text-slate-500">
                  <th className="py-2">Image</th>
                  <th className="py-2">Name</th>
                  <th className="py-2">Position</th>
                  <th className="py-2">Major In</th>
                  <th className="py-2">Phone</th>
                  <th className="py-2">Email</th>
                  <th className="py-2">Short Description</th>
                  <th className="py-2">Role</th>
                  <th className="py-2">Actions</th>
                </tr>
              </thead>
              <tbody>
  {(items || []).map((it) => {
    const roleParts = [];
    if (it.type?.includes("chef")) roleParts.push("Chef");
    if (it.type?.includes("eventmanager")) roleParts.push("Event Manager");
    const role = roleParts.length ? roleParts.join(" & ") : "-";

    return (
      <tr key={it.id} className="bg-white border-b">
        <td className="py-2 px-3">
          <div className="h-12 w-12 rounded overflow-hidden flex items-center justify-center bg-slate-100">
            {it.image ? (
              <img 
  src={it.image ? `http://localhost/swigo/${it.image}` : ""} 
  alt="" 
  className="h-full w-full object-cover" 
/>

            ) : (
              <div className="text-xs text-slate-400">No image</div>
            )}
          </div>
        </td>
        <td className="py-2 px-3">{it.name || "-"}</td>
        <td className="py-2 px-3">{it.position || "-"}</td>
        <td className="py-2 px-3">{it.major_in || "-"}</td>
        <td className="py-2 px-3">{it.phonenumber || "-"}</td>
        <td className="py-2 px-3 break-words">{it.email || "-"}</td>
        <td className="py-2 px-3 break-words">{it.description || "-"}</td>
        <td className="py-2 px-3">{role}</td>
        <td className="py-2 px-3 flex gap-2">
          <button
            onClick={() => { setEditing(it); setShowForm(true); }}
            className="px-3 py-1 rounded bg-gradient-to-r from-orange-400 to-rose-400 text-white text-sm"
          >
            Edit
          </button>
          <button
            onClick={() => handleDelete(it.id)}
            className="px-3 py-1 rounded bg-red-800 text-white text-sm"
          >
            Delete
          </button>
        </td>
      </tr>
    );
  })}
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
          <ChefForm 
            initialData={editing} 
            onClose={() => { setShowForm(false); setEditing(null); }} 
            onSubmit={async (form) => { 
              try { 
                if (editing) await handleUpdate(editing.id, form); 
                else await handleCreate(form); 
              } catch (err) { 
                console.error(err); 
              } 
            }} 
          />
        </Modal>
      )}

      {toast && (<div className={`fixed right-4 bottom-4 px-4 py-3 rounded-md shadow ${toast.k === "success" ? "bg-emerald-500 text-white" : "bg-rose-500 text-white"}`}>{toast.msg}</div>)}
    </div>
  );
}

// ---------- Modal Component ----------
function Modal({ children, onClose }) {
  useEffect(() => {
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const handleKey = (e) => { if (e.key === "Escape") onClose(); };
    window.addEventListener("keydown", handleKey);
    return () => { 
      window.removeEventListener("keydown", handleKey); 
      document.body.style.overflow = prev; 
    };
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


// ---------- Chef Form with Image Retention ----------
export function ChefForm({ initialData = null, onClose, onSubmit }) {
  const [form, setForm] = useState({
    name: "",
    position: "",
    major_in: "",
    email: "",
    phonenumber: "",
    description: "",
    isChef: false,
    isEvent: false,
    file: null,
    image: null, // will hold existing or new image URL
  });

  useEffect(() => { 
    if (initialData) {
      setForm({
        name: initialData.name || "",
        position: initialData.position || "",
        major_in: initialData.major_in || "",
        email: initialData.email || "",
        phonenumber: initialData.phonenumber || "",
        description: initialData.description || "",
        isChef: initialData.type?.includes("chef") || false,
        isEvent: initialData.type?.includes("eventmanager") || false,
        file: null,
        image: initialData.image || null, // keep existing image
      });
    }
  }, [initialData]);

  const handleChange = (e) => {
    const { name, value, type, checked, files } = e.target;

    if (type === "file") {
      if (files && files[0]) {
        setForm({ ...form, file: files[0], image: URL.createObjectURL(files[0]) });
      }
    } else {
      setForm({ ...form, [name]: type === "checkbox" ? checked : value });
    }
  };

  const [isSubmitting, setIsSubmitting] = useState(false);

  const submitWrapper = async (e) => {
    e.preventDefault();
    try {
      setIsSubmitting(true);
      await onSubmit(form); // parent handles create/update
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <form onSubmit={submitWrapper} className="border rounded-md p-4 mb-4 bg-orange-50">
      <div className="flex justify-between items-center mb-3">
        <h3 className="font-semibold text-lg">Add / Edit Chef or Event Manager</h3>
        <button type="button" onClick={onClose} className="text-red-600 font-medium">✕ Close</button>
      </div>

      {/* Image preview */}
      <div className="mb-3">
        <div className="h-32 w-32 bg-slate-100 rounded overflow-hidden flex items-center justify-center">
          {form.image ? (
            <img src={form.image} alt="preview" className="h-full w-full object-cover" />
          ) : (
            <div className="text-xs text-slate-400">No image</div>
          )}
        </div>
      </div>

      <div className="grid md:grid-cols-2 gap-4">
        <input type="file" accept="image/*" onChange={handleChange} className="border rounded px-3 py-2" />
        <input name="name" placeholder="Name" value={form.name} onChange={handleChange} className="border rounded px-3 py-2" />
        <input name="position" placeholder="Position" value={form.position} onChange={handleChange} className="border rounded px-3 py-2" />
        <input name="major_in" placeholder="Major In (optional)" value={form.major_in} onChange={handleChange} className="border rounded px-3 py-2" />
        <input name="email" placeholder="Email (optional)" value={form.email} onChange={handleChange} className="border rounded px-3 py-2" />
        <input name="phonenumber" placeholder="Phone Number (optional)" value={form.phonenumber} onChange={handleChange} className="border rounded px-3 py-2" />
      </div>

      <textarea name="description" placeholder="Short Description" value={form.description} onChange={handleChange} className="border rounded px-3 py-2 mt-3 w-full" />

      <div className="flex flex-wrap gap-4 mt-3">
        <label className="flex items-center gap-2">
          <input type="checkbox" name="isChef" checked={form.isChef} onChange={handleChange} />Chef
        </label>
        <label className="flex items-center gap-2">
          <input type="checkbox" name="isEvent" checked={form.isEvent} onChange={handleChange} />Event
        </label>
      </div>

      <button type="submit" disabled={isSubmitting} className={`mt-4 bg-gradient-to-r from-orange-500 to-rose-500 text-white px-4 py-2 rounded-md ${isSubmitting ? 'opacity-60 cursor-not-allowed' : ''}`}>
        {isSubmitting ? 'Saving...' : 'Save'}
      </button>
    </form>
  );
}

