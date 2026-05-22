import { useState, useEffect } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import { Scissors, ShoppingBag, LogOut, LayoutDashboard, Plus, Gift } from "lucide-react";
import GiftList from "./Gifts/GiftList";
import GiftForm from "./Gifts/GiftForm";

export default function AdminGifts() {
  const navigate = useNavigate();
  const admin = JSON.parse(localStorage.getItem("admin"));
  const GIFTS_API_BASE = "http://localhost/valoure/gifts.php";

  const normalizeGift = (row) => ({
    ...row,
    discountPrice: row.discountPrice ?? row.discount_price ?? "",
    isNewArrival: Boolean(
      row.isNewArrival ?? row.is_new_arrival ?? row.is_new_arrival === "1"
    ),
  });

  const [view, setView] = useState("list"); // "list" or "form"
  const [gifts, setGifts] = useState([]);
  const [editingId, setEditingId] = useState(null);

  const [form, setForm] = useState({
    name: "",
    description: "",
    price: "",
    discountPrice: "",
    image: "",
    items: "",
    stock: "in-stock",
    isNewArrival: false,
    rating: 5,
    reviews: 0
  });
  const [imageFile, setImageFile] = useState(null);

  // 📥 Fetch existing gifts on mount
  useEffect(() => {
    const fetchGifts = async () => {
      try {
        const res = await fetch(`${GIFTS_API_BASE}?action=get`);
        const data = await res.json();
        if (data.status === "success") {
          setGifts((data.gifts || []).map(normalizeGift));
        }
      } catch (err) {
        console.error("Error fetching gifts:", err);
      }
    };
    fetchGifts();
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      // Create FormData to handle file uploads
      const formData = new FormData();

      formData.append("action", editingId ? "update" : "add");
      
      formData.append("name", form.name);
      formData.append("description", form.description);
      formData.append("price", form.price);
      formData.append("discountPrice", form.discountPrice);
      formData.append("items", form.items);
      formData.append("stock", form.stock);
      // Important: PHP checks `isset($_POST['isNewArrival'])` => only send when true
      if (form.isNewArrival) formData.append("isNewArrival", "1");
      formData.append("rating", form.rating);
      formData.append("reviews", form.reviews);
      
      // Add file if provided
      if (imageFile) {
        formData.append("image", imageFile);
      }
      
      if (editingId) {
        formData.append("id", editingId);
      }

      const res = await fetch(GIFTS_API_BASE, {
        method: "POST",
        body: formData  // Don't set Content-Type header; browser will set it
      });

      const result = await res.json();

      if (result.status === "success") {
        alert(editingId ? "Gift updated ✅" : "Gift added ✅");
        setForm({
          name: "",
          description: "",
          price: "",
          discountPrice: "",
          image: "",
          items: "",
          stock: "in-stock",
          isNewArrival: false,
          rating: 5,
          reviews: 0
        });
        setImageFile(null);
        setEditingId(null);
        setView("list");
        // Refresh gifts
        const refreshRes = await fetch(`${GIFTS_API_BASE}?action=get`);
        const refreshData = await refreshRes.json();
        if (refreshData.status === "success") {
          setGifts((refreshData.gifts || []).map(normalizeGift));
        }
      } else {
        alert("Error: " + result.message);
      }
    } catch (err) {
      console.error(err);
      alert("Server error ❌");
    }
  };

  const handleEdit = (gift) => {
    setEditingId(gift.id);
    setForm({
      name: gift.name,
      description: gift.description,
      price: gift.price,
      discountPrice: gift.discountPrice || gift.discount_price || "",
      image: gift.image,
      items: gift.items || "",
      stock: gift.stock,
      isNewArrival: Boolean(gift.isNewArrival ?? gift.is_new_arrival ?? false),
      rating: gift.rating || 5,
      reviews: gift.reviews || 0
    });
    setImageFile(null);
    setView("form");
  };

  const handleDelete = async (id) => {
    if (!confirm("Are you sure you want to delete this gift set?")) return;

    try {
      const formData = new FormData();
      formData.append("action", "delete");
      formData.append("id", id);

      const res = await fetch(GIFTS_API_BASE, {
        method: "POST",
        body: formData
      });

      const result = await res.json();
      if (result.status === "success") {
        alert("Gift deleted ✅");
        setGifts(gifts.filter(g => g.id !== id));
      } else {
        alert("Error deleting gift");
      }
    } catch (err) {
      console.error(err);
      alert("Server error ❌");
    }
  };

  const handleLogout = () => {
    localStorage.removeItem("admin");
    localStorage.removeItem("adminToken");
    navigate("/admin/signin");
  };

  const handleCancel = () => {
    setEditingId(null);
    setForm({
      name: "",
      description: "",
      price: "",
      discountPrice: "",
      image: "",
      items: "",
      stock: "in-stock",
      isNewArrival: false,
      rating: 5,
      reviews: 0
    });
    setImageFile(null);
    setView("list");
  };

  const location = useLocation();

  const menu = [
    { name: "All", icon: LayoutDashboard, path: "/admin/dashboard" },
    { name: "Services", icon: Scissors, path: "/admin/services" },
    { name: "Products", icon: ShoppingBag, path: "/admin/shop" },
    { name: "Gifts", icon: Gift, path: "/admin/gifts" },
  ];

  return (
    <div className="flex min-h-screen bg-[#f9fafb]">
      {/* Sidebar */}
      <div className="w-64 bg-white shadow-xl p-6 flex flex-col justify-between">
        <div>
          <h1 className="text-2xl font-['Playfair_Display'] mb-10 text-[#d4a5a5]">
            Valoure Admin
          </h1>

          <nav className="space-y-3">
            {menu.map((item) => {
              const Icon = item.icon;
              const active = location.pathname === item.path;

              return (
                <button
                  key={item.name}
                  onClick={() => navigate(item.path)}
                  className={`flex items-center gap-3 w-full p-3 rounded-xl transition ${
                    active
                      ? "bg-[#f5e6e8] text-[#d4a5a5]"
                      : "hover:bg-gray-100"
                  }`}
                >
                  <Icon className="w-5 h-5" />
                  {item.name}
                </button>
              );
            })}
          </nav>
        </div>

        <div>
          <div className="mb-4 text-sm text-gray-600">
            Logged in as <br />
            <span className="font-semibold text-black">
              {admin?.name || "Admin"}
            </span>
          </div>

          <button
            onClick={handleLogout}
            className="w-full bg-red-600 hover:bg-red-700 text-white py-2 rounded-lg flex items-center justify-center gap-2 transition"
          >
            <LogOut className="w-4 h-4" />
            Logout
          </button>
        </div>
      </div>

      {/* Main Content */}
      <div className="flex-1 p-8">
        {/* Header */}
        <div className="flex justify-between items-center mb-8">
          <h2 className="text-4xl font-['Playfair_Display'] text-gray-800">
            {view === "list" ? "Gift Sets" : editingId ? "Edit Gift Set" : "Add Gift Set"}
          </h2>
          
          {view === "list" && (
            <button
              onClick={() => setView("form")}
              className="bg-[#d4a5a5] hover:bg-[#c19595] text-white px-6 py-3 rounded-full flex items-center gap-2 shadow-lg transition"
            >
              <Plus className="w-5 h-5" />
              Add Gift
            </button>
          )}
        </div>

        {/* Content */}
        <div>
          {view === "list" ? (
            <GiftList
              gifts={gifts}
              onEdit={handleEdit}
              onDelete={handleDelete}
            />
          ) : (
            <GiftForm
              form={form}
              setForm={setForm}
              imageFile={imageFile}
              setImageFile={setImageFile}
              editingId={editingId}
              handleSubmit={handleSubmit}
              handleCancel={handleCancel}
            />
          )}
        </div>
      </div>
    </div>
  );
}
