import { useNavigate, useLocation } from "react-router-dom";
import {
  LayoutDashboard,
  Scissors,
  ShoppingBag,
  LogOut,
  Package,
  Users,
  BarChart3,
  Gift
} from "lucide-react";

export default function AdminDashboard() {
  const navigate = useNavigate();
  const location = useLocation();

  const admin = JSON.parse(localStorage.getItem("admin"));

  const handleLogout = () => {
    localStorage.removeItem("admin");
    localStorage.removeItem("adminToken");
    navigate("/admin/signin");
  };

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
          {/* Logo */}
          <h1 className="text-2xl font-['Playfair_Display'] mb-10 text-[#d4a5a5]">
            Valoure Admin
          </h1>

          {/* Menu */}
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

        {/* User + Logout */}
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

      {/* Main */}
      <div className="flex-1 p-10">

        {/* Header */}
        <div className="mb-10">
          <h1 className="text-4xl font-['Playfair_Display'] mb-2">
            Welcome back, {admin?.name || "Admin"} 👋
          </h1>
          <p className="text-gray-600">
            Here's what's happening in your Valoure store today
          </p>
        </div>

        {/* Stats */}
        <div className="grid md:grid-cols-3 gap-6 mb-10">

          <div className="bg-white p-6 rounded-3xl shadow hover:shadow-xl transition">
            <div className="flex items-center gap-3 mb-3">
              <Package className="text-[#d4a5a5]" />
              <h2 className="text-lg">Total Services</h2>
            </div>
            <p className="text-3xl font-bold">12</p>
          </div>

          <div className="bg-white p-6 rounded-3xl shadow hover:shadow-xl transition">
            <div className="flex items-center gap-3 mb-3">
              <ShoppingBag className="text-[#d4a5a5]" />
              <h2 className="text-lg">Products</h2>
            </div>
            <p className="text-3xl font-bold">28</p>
          </div>

          <div className="bg-white p-6 rounded-3xl shadow hover:shadow-xl transition">
            <div className="flex items-center gap-3 mb-3">
              <Users className="text-[#d4a5a5]" />
              <h2 className="text-lg">Customers</h2>
            </div>
            <p className="text-3xl font-bold">120</p>
          </div>

        </div>

        {/* Quick Actions */}
        <div className="grid md:grid-cols-3 gap-6">

          <div
            onClick={() => navigate("/admin/services")}
            className="cursor-pointer bg-gradient-to-br from-[#f5e6e8] to-white p-8 rounded-3xl shadow hover:shadow-xl transition"
          >
            <h2 className="text-2xl mb-2 font-semibold">
              Manage Services ✂️
            </h2>
            <p className="text-gray-600">
              Add, edit, and manage spa & grooming services
            </p>
          </div>

          <div
            onClick={() => navigate("/admin/shop")}
            className="cursor-pointer bg-gradient-to-br from-[#ede8f5] to-white p-8 rounded-3xl shadow hover:shadow-xl transition"
          >
            <h2 className="text-2xl mb-2 font-semibold">
              Manage Shop 🛍️
            </h2>
            <p className="text-gray-600">
              Manage products, stock & cosmetics
            </p>
          </div>

          <div
            onClick={() => navigate("/admin/gifts")}
            className="cursor-pointer bg-gradient-to-br from-[#f5e8f0] to-white p-8 rounded-3xl shadow hover:shadow-xl transition"
          >
            <h2 className="text-2xl mb-2 font-semibold">
              Manage Gifts 🎁
            </h2>
            <p className="text-gray-600">
              Create and manage gift sets & bundles
            </p>
          </div>

        </div>

        {/* Analytics Placeholder */}
        <div className="mt-10 bg-white p-6 rounded-3xl shadow">
          <div className="flex items-center gap-3 mb-3">
            <BarChart3 className="text-[#d4a5a5]" />
            <h2 className="text-xl">Analytics</h2>
          </div>
          <p className="text-gray-600">
            Sales charts and reports coming soon...
          </p>
        </div>

      </div>
    </div>
  );
}