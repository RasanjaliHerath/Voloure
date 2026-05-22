import { useState, useEffect } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import { Scissors, ShoppingBag, LogOut, LayoutDashboard, Plus, Gift } from "lucide-react";
import ProductList from "./Products/ProductList";
import ProductForm from "./Products/ProductForm";

export default function AdminProducts() {
  const navigate = useNavigate();
  const admin = JSON.parse(localStorage.getItem("admin"));

  const [view, setView] = useState("list"); // "list" or "form"
  const [products, setProducts] = useState([]);
  const [editingId, setEditingId] = useState(null);

  const [form, setForm] = useState({
    name: "",
    category: "skincare",
    price: "",
    discountPrice: "",
    image: "",
    stock: "in-stock",
    isNewArrival: false,
    rating: 5,
    reviews: 0
  });
  const [imageFile, setImageFile] = useState(null);

  // 📥 Fetch existing products on mount
  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const res = await fetch("http://localhost/valoure/product.php?action=get");
        const data = await res.json();
        if (data.status === "success") {
          setProducts(data.products || []);
        }
      } catch (err) {
        console.error("Error fetching products:", err);
      }
    };
    fetchProducts();
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const formData = new FormData();
      
      formData.append("action", editingId ? "update" : "add");
      formData.append("name", form.name);
      formData.append("category", form.category);
      formData.append("price", form.price);
      formData.append("discount_price", form.discountPrice);
      formData.append("stock", form.stock);
      formData.append("is_new_arrival", form.isNewArrival ? 1 : 0);
      formData.append("rating", form.rating);
      
      // Add file if provided
      if (imageFile) {
        formData.append("image", imageFile);
      }
      
      if (editingId) {
        formData.append("id", editingId);
      }

      const res = await fetch("http://localhost/valoure/product.php", {
        method: "POST",
        body: formData  // Don't set Content-Type header; browser will set it
      });

      const result = await res.json();

      if (result.status === "success") {
        alert(editingId ? "Product updated ✅" : "Product added ✅");
        setForm({
          name: "",
          category: "skincare",
          price: "",
          discountPrice: "",
          image: "",
          stock: "in-stock",
          isNewArrival: false,
          rating: 5,
          reviews: 0
        });
        setImageFile(null);
        setEditingId(null);
        setView("list");
        // Refresh products
        const refreshRes = await fetch("http://localhost/valoure/product.php?action=get");
        const refreshData = await refreshRes.json();
        if (refreshData.status === "success") {
          setProducts(refreshData.products || []);
        }
      } else {
        alert("Error: " + result.message);
      }
    } catch (err) {
      console.error(err);
      alert("Server error ❌");
    }
  };

  const handleEdit = (product) => {
    setEditingId(product.id);
    setForm({
      name: product.name,
      category: product.category,
      price: product.price,
      discountPrice: product.discount_price || "",
      image: product.image,
      stock: product.stock,
      isNewArrival: product.is_new_arrival == 1,
      rating: product.rating || 5,
      reviews: product.reviews || 0
    });
    setImageFile(null);
    setView("form");
  };

  const handleDelete = async (id) => {
    if (!confirm("Are you sure you want to delete this product?")) return;

    try {
      const formData = new FormData();
      formData.append("action", "delete");
      formData.append("id", id);

      const res = await fetch("http://localhost/valoure/product.php", {
        method: "POST",
        body: formData
      });

      const result = await res.json();
      if (result.status === "success") {
        alert("Product deleted ✅");
        setProducts(products.filter(p => p.id !== id));
      } else {
        alert("Error deleting product");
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
      category: "Skincare",
      price: "",
      discountPrice: "",
      image: "",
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
            {view === "list" ? "Shop Products" : editingId ? "Edit Product" : "Add Product"}
          </h2>
          
          {view === "list" && (
            <button
              onClick={() => setView("form")}
              className="bg-[#d4a5a5] hover:bg-[#c19595] text-white px-6 py-3 rounded-full flex items-center gap-2 shadow-lg transition"
            >
              <Plus className="w-5 h-5" />
              Add Product
            </button>
          )}
        </div>

        {/* Content */}
        <div>
          {view === "list" ? (
            <ProductList
              products={products}
              onEdit={handleEdit}
              onDelete={handleDelete}
            />
          ) : (
            <ProductForm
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
