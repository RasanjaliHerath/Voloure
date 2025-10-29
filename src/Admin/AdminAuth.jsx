import React, { useEffect, useMemo, useState } from "react";
import Header from "./AdminPanel/Header";
import Sidebar from "./AdminPanel/Sidebar";
import MainContent from "./AdminPanel/MainContent";

const initialData = {
  fastFood: [
    { id: 1, title: "Cheeseburger", description: "Juicy patty with cheese", price: 6.99, image: null },
    { id: 2, title: "Fries", description: "Crispy golden fries", price: 2.99, image: null },
  ],
  casualDining: [
    { id: 1, title: "Margherita Pizza", description: "Wood-fired pizza", price: 12.5, image: null },
  ],
  cafes: [
    { id: 1, title: "Blueberry Muffin", description: "Freshly baked", price: 3.5, image: null },
  ],
  offers: [
    { id: 1, title: "Lunch Combo", description: "Burger + Fries 20% off", discount: 20, category: "Fast Food", subcategory: "Fast Food Offers", image: null },
  ],
  chefs: [
    { id: 1, name: "Olivia Brown", role: "Head Chef", contact: "olivia@restaurant.com", bio: "10 years experience", photo: null },
  ],
};

export default function Admin() {
  const [data, setData] = useState(initialData);
  const [section, setSection] = useState("fastFood");
  const [query, setQuery] = useState("");
  const [toast, setToast] = useState(null);
  const [editing, setEditing] = useState(null);
  const [showForm, setShowForm] = useState(false);

  const [refreshCounts, setRefreshCounts] = useState(0);

  useEffect(() => {
    // In real app, fetch initial data from PHP API endpoints
  }, []);

  const counts = useMemo(
    () => ({
      fastFood: data.fastFood.length,
      casualDining: data.casualDining.length,
      cafes: data.cafes.length,
      offers: data.offers.length,
      chefs: data.chefs.length,
    }),
    [data]
  );

  const showToast = (msg, type = "success") => {
    setToast({ msg, type });
    setTimeout(() => setToast(null), 3000);
  };

 const handleDelete = (id) => {
  if (!confirm("Delete this item?")) return;
  setData((d) => {
    const copy = { ...d };
    copy[section] = copy[section].filter((i) => i.id !== id);
    return copy;
  });
  showToast("Item deleted", "success");

  // ✅ Trigger Sidebar to refetch counts
  setRefreshCounts(prev => prev + 1);
};


  const upsertItem = async (payload) => {
    const item = { ...payload };
    if (payload.file) {
      try {
        const fd = new FormData();
        fd.append("image", payload.file);
        const res = await fetch("/api/upload", { method: "POST", body: fd });
        if (res.ok) {
          const json = await res.json();
          item.image = json.url;
        } else {
          item.image = URL.createObjectURL(payload.file);
        }
      } catch (err) {
        item.image = URL.createObjectURL(payload.file);
      }
      delete item.file;
    }

  setData((d) => {
  const copy = { ...d };
  const arr = [...copy[section]];
  if (item.id) {
    const idx = arr.findIndex((x) => x.id === item.id);
    if (idx !== -1) arr[idx] = { ...arr[idx], ...item };
    else arr.unshift(item);
  } else {
    item.id = Date.now();
    arr.unshift(item);
  }
  copy[section] = arr;
  return copy;
});

// ✅ Trigger Sidebar to refetch counts
setRefreshCounts(prev => prev + 1);

showToast(editing ? "Item updated" : "Item added", "success");
setShowForm(false);
setEditing(null);

 
  };

  const handleEdit = (item) => {
    setEditing(item);
    setShowForm(true);
  };

  const logout = () => {
    localStorage.removeItem("admin_token");
    showToast("Logged out", "info");
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-orange-50 to-rose-50">
      <Header onLogout={logout} />
      <div className="flex">
        <Sidebar
  section={section}
  setSection={setSection}
  counts={counts}  // <-- pass counts from data state
  setQuery={setQuery}
/>

        <MainContent section={section} data={data} onAdd={() => setShowForm(true)} onEdit={handleEdit} onDelete={handleDelete} query={query} setQuery={setQuery} />
      </div>

      {showForm && (
        <div className="fixed inset-0 z-50 flex items-center justify-center">
          <div className="absolute inset-0 bg-black/40" onClick={() => { setShowForm(false); setEditing(null); }}></div>
          <div className="relative z-50 w-full max-w-2xl p-4">
            <div className="bg-white rounded-md shadow p-6">
              <ItemForm section={section} initial={editing} onSubmit={upsertItem} onCancel={() => { setShowForm(false); setEditing(null); }} />
            </div>
          </div>
        </div>
      )}

      {toast && (
        <div className={`fixed right-4 bottom-4 px-4 py-3 rounded-md shadow ${toast.type === "success" ? "bg-emerald-500 text-white" : "bg-rose-500 text-white"}`}>
          {toast.msg}
        </div>
      )}
    </div>
  );
}

function ItemForm({ section, initial, onSubmit, onCancel }) {
  const isChef = section === "chefs";
  const isOffer = section === "offers";
  const [title, setTitle] = useState((initial && (initial.title || initial.name)) || "");
  const [description, setDescription] = useState((initial && (initial.description || initial.bio)) || "");
  const [price, setPrice] = useState((initial && initial.price) || "");
  const [discount, setDiscount] = useState((initial && initial.discount) || "");
  const [category, setCategory] = useState((initial && (initial.category || initial.subcategory)) || "");
  const [role, setRole] = useState((initial && initial.role) || "");
  const [contact, setContact] = useState((initial && initial.contact) || "");
  const [file, setFile] = useState(null);

  useEffect(() => {
    if (isOffer && !category) setCategory("Special Offers");
  }, []);

  const submit = (e) => {
    e.preventDefault();
    const payload = { file };
    if (isChef) {
      payload.name = title;
      payload.role = role;
      payload.contact = contact;
      payload.bio = description;
      if (initial && initial.id) payload.id = initial.id;
    } else if (isOffer) {
      payload.title = title;
      payload.description = description;
      payload.discount = discount ? Number(discount) : undefined;
      payload.category = category;
      payload.subcategory = category;
      if (initial && initial.id) payload.id = initial.id;
    } else {
      payload.title = title;
      payload.description = description;
      payload.price = price ? Number(price) : undefined;
      if (initial && initial.id) payload.id = initial.id;
    }
    onSubmit(payload);
  };

  return (
    <form onSubmit={submit} className="bg-white rounded-md shadow p-6">
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-lg font-medium">{initial ? "Edit" : "Create"} {section === "chefs" ? "Person" : section === "offers" ? "Offer" : "Item"}</h3>
        <div>
          <button type="button" onClick={onCancel} className="text-sm text-slate-600">Close</button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
        <div>
          <label className="text-xs">{isChef ? "Name" : "Title"}</label>
          <input value={title} onChange={(e) => setTitle(e.target.value)} className="w-full border rounded px-2 py-2" required />
        </div>

        {isChef && (
          <div>
            <label className="text-xs">Role</label>
            <input value={role} onChange={(e) => setRole(e.target.value)} className="w-full border rounded px-2 py-2" />
          </div>
        )}

        {!isChef && !isOffer && (
          <div>
            <label className="text-xs">Price (optional)</label>
            <input value={price} onChange={(e) => setPrice(e.target.value)} className="w-full border rounded px-2 py-2" />
          </div>
        )}

        {isOffer && (
          <div>
            <label className="text-xs">Discount %</label>
            <input value={discount} onChange={(e) => setDiscount(e.target.value)} type="number" className="w-full border rounded px-2 py-2" />
          </div>
        )}

        {isOffer && (
          <div className="md:col-span-2">
            <label className="text-xs">Offer Category</label>
            <select value={category} onChange={(e) => setCategory(e.target.value)} className="w-full border rounded px-2 py-2">
              <option>Special Offers</option>
              <option>Fast Food Offers</option>
              <option>Casual Dining Offers</option>
              <option>Cafés & Bakeries Offers</option>
            </select>
          </div>
        )}

        {isChef && (
          <div className="md:col-span-2">
            <label className="text-xs">Contact</label>
            <input value={contact} onChange={(e) => setContact(e.target.value)} className="w-full border rounded px-2 py-2" />
          </div>
        )}

        <div className="md:col-span-2">
          <label className="text-xs">Description / Bio</label>
          <textarea value={description} onChange={(e) => setDescription(e.target.value)} className="w-full border rounded px-2 py-2" rows={4} />
        </div>

        <div>
          <label className="text-xs">Photo / Image</label>
          <input type="file" onChange={(e) => setFile(e.target.files[0])} className="w-full" />
        </div>
      </div>

      <div className="mt-4 flex justify-end gap-2">
        <button type="button" onClick={onCancel} className="px-3 py-2 border rounded">Cancel</button>
        <button type="submit" className="px-4 py-2 bg-amber-500 text-white rounded">{initial ? "Save" : "Create"}</button>
      </div>
    </form>
  );
}
