import { useState, useEffect } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import { Scissors, ShoppingBag, LogOut, LayoutDashboard, Plus, Gift } from "lucide-react";
import ServiceList from "./Services/ServiceList";
import ServiceForm from "./Services/ServiceForm";

export default function AddService() {
  const navigate = useNavigate();
  const admin = JSON.parse(localStorage.getItem("admin"));

  const [view, setView] = useState("list"); // "list" or "form"
  const [services, setServices] = useState([]);
  const [editingId, setEditingId] = useState(null);

  const [form, setForm] = useState({
    name: "",
    description: "",
    duration: "",
    price: "",
    discountPrice: "",
    image: "",
    category: "spa",
    benefits: ""
  });
  const [imageFile, setImageFile] = useState(null);

  // 📥 Fetch existing services on mount
  useEffect(() => {
    const fetchServices = async () => {
      try {
        const res = await fetch("http://localhost/valoure/get_services.php");
        const data = await res.json();
        if (data.status === "success") {
          setServices(data.services || []);
        }
      } catch (err) {
        console.error("Error fetching services:", err);
      }
    };
    fetchServices();
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const endpoint = editingId
        ? `http://localhost/valoure/edit_service.php`
        : `http://localhost/valoure/add_service.php`;

      // Create FormData to handle file uploads
      const formData = new FormData();
      
      formData.append("name", form.name);
      formData.append("description", form.description);
      formData.append("category", form.category);
      formData.append("duration", form.duration);
      formData.append("price", form.price);
      formData.append("discountPrice", form.discountPrice);
      formData.append("benefits", form.benefits);
      
      // Add file if provided
      if (imageFile) {
        formData.append("image", imageFile);
      }
      
      if (editingId) {
        formData.append("id", editingId);
      }

      const res = await fetch(endpoint, {
        method: "POST",
        body: formData  // Don't set Content-Type header; browser will set it
      });

      const result = await res.json();

      if (result.status === "success") {
        alert(editingId ? "Service updated ✅" : "Service added ✅");
        setForm({
          name: "",
          description: "",
          duration: "",
          price: "",
          discountPrice: "",
          image: "",
          category: "spa",
          benefits: ""
        });
        setImageFile(null);
        setEditingId(null);
        setView("list");
        // Refresh services
        const refreshRes = await fetch("http://localhost/valoure/get_services.php");
        const refreshData = await refreshRes.json();
        if (refreshData.status === "success") {
          setServices(refreshData.services || []);
        }
      } else {
        alert("Error: " + result.message);
      }
    } catch (err) {
      console.error(err);
      alert("Server error ❌");
    }
  };

  const handleEdit = (service) => {
    setEditingId(service.id);
    setForm({
      name: service.name,
      description: service.description,
      duration: service.duration || "",
      price: service.price,
      discountPrice: service.discountPrice || "",
      image: service.image,
      category: service.category,
      benefits: Array.isArray(service.benefits) ? service.benefits.join(", ") : service.benefits
    });
    setImageFile(null); // Reset file input
    setView("form");
  };

  const handleDelete = async (id) => {
    if (!confirm("Are you sure you want to delete this service?")) return;

    try {
      const res = await fetch("http://localhost/valoure/delete_service.php", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ id })
      });

      const result = await res.json();
      if (result.status === "success") {
        alert("Service deleted ✅");
        setServices(services.filter(s => s.id !== id));
      } else {
        alert("Error deleting service");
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
            className="flex items-center gap-3 w-full p-3 rounded-xl bg-red-100 text-red-600 hover:bg-red-200 transition"
          >
            <LogOut className="w-5 h-5" />
            Logout
          </button>
        </div>
      </div>

      {/* Main Content */}
      <div className="flex-1 p-10">
        {/* Header with Add Button */}
        <div className="flex justify-between items-center mb-8">
          <h1 className="text-4xl font-['Playfair_Display']">
            {view === "list" ? "Manage Services" : editingId ? "Edit Service" : "Add New Service"}
          </h1>
          {view === "list" && (
            <button
              onClick={() => {
                setEditingId(null);
                setForm({
                  name: "",
                  description: "",
                  duration: "",
                  price: "",
                  discountPrice: "",
                  image: "",
                  category: "spa",
                  benefits: ""
                });
                setView("form");
              }}
              className="flex items-center gap-2 bg-[#d4a5a5] hover:bg-[#c19595] text-white px-6 py-3 rounded-full shadow-lg transition"
            >
              <Plus className="w-5 h-5" />
              Add Service
            </button>
          )}
        </div>

        {/* List View */}
        {view === "list" ? (
          <ServiceList services={services} onEdit={handleEdit} onDelete={handleDelete} />
        ) : (
          /* Form View */
          <ServiceForm
            form={form}
            setForm={setForm}
            imageFile={imageFile}
            setImageFile={setImageFile}
            editingId={editingId}
            handleSubmit={handleSubmit}
            handleCancel={() => {
              setView("list");
              setEditingId(null);
              setImageFile(null);
              setForm({
                name: "",
                description: "",
                duration: "",
                price: "",
                discountPrice: "",
                image: "",
                category: "spa",
                benefits: ""
              });
            }}
          />
        )}
      </div>
    </div>
  );
}