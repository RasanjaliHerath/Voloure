import { useState } from "react";
import { motion } from "framer-motion";
import { Eye, EyeOff, ShieldCheck, LogIn } from "lucide-react";
import { useNavigate } from "react-router-dom";

export default function AdminLogin({ setToken }) {
  const navigate = useNavigate();

  const [form, setForm] = useState({
    email: "",
    password: "",
    remember: false
  });

  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
  e.preventDefault();
  setLoading(true);

  try {
    const res = await fetch("http://localhost/valoure/login.php", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        email: form.email,
        password: form.password,
      }),
    });

    const data = await res.json();

    if (data.status === "success") {
      alert("Login successful 🔐");

      // ✅ Store token + user
      localStorage.setItem("adminToken", "true");
      localStorage.setItem("admin", JSON.stringify(data.user));

      // ✅ Update app state
      setToken("true");

      // ✅ Redirect
      navigate("/admin/dashboard");

    } else {
      alert(data.message);
    }

  } catch (error) {
    console.error(error);
    alert("Server error ❌");
  }

  setLoading(false);
};

  return (
    <div className="min-h-screen flex items-center justify-center px-6 bg-gradient-to-b from-[#f5e6e8] via-white to-[#faf8f7]">

      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        className="w-full max-w-md bg-white rounded-3xl p-8 shadow-2xl"
      >

        {/* Header */}
        <div className="text-center mb-8">
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-[#f5e6e8] rounded-full mb-4">
            <ShieldCheck className="w-4 h-4 text-[#d4a5a5]" />
            <span className="text-sm text-[#d4a5a5]">Admin Login</span>
          </div>

          <h1 className="font-['Playfair_Display'] text-3xl mb-2">
            Welcome Back
          </h1>

          <p className="text-gray-600 text-sm">
            Sign in to manage Valoure platform
          </p>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="space-y-5">

          {/* Email */}
          <input
            type="email"
            placeholder="Admin Email"
            required
            value={form.email}
            onChange={(e) => setForm({ ...form, email: e.target.value })}
            className="w-full p-4 rounded-2xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-[#d4a5a5]"
          />

          {/* Password */}
          <div className="relative">
            <input
              type={showPassword ? "text" : "password"}
              placeholder="Password"
              required
              value={form.password}
              onChange={(e) => setForm({ ...form, password: e.target.value })}
              className="w-full p-4 rounded-2xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-[#d4a5a5]"
            />

            <button
              type="button"
              onClick={() => setShowPassword(!showPassword)}
              className="absolute right-4 top-4 text-gray-500"
            >
              {showPassword ? <EyeOff /> : <Eye />}
            </button>
          </div>

          {/* Remember + Forgot */}
          <div className="flex justify-between items-center text-sm">
            <label className="flex items-center gap-2 text-gray-600">
              <input
                type="checkbox"
                checked={form.remember}
                onChange={(e) =>
                  setForm({ ...form, remember: e.target.checked })
                }
              />
              Remember me
            </label>

            <span className="text-[#d4a5a5] cursor-pointer hover:underline">
              Forgot password?
            </span>
          </div>

          {/* Button */}
          <button
            type="submit"
            disabled={loading}
            className="w-full bg-[#d4a5a5] hover:bg-[#c19595] text-white py-4 rounded-full shadow-lg flex items-center justify-center gap-2"
          >
            {loading ? "Signing in..." : <>Sign In <LogIn className="w-4 h-4" /></>}
          </button>
        </form>

        {/* Footer */}
        <p className="text-center text-sm text-gray-500 mt-6">
          Don't have an account?{" "}
          <span
            onClick={() => navigate("/admin/signup")}
            className="text-[#d4a5a5] cursor-pointer hover:underline"
          >
            Sign Up
          </span>
        </p>

      </motion.div>
    </div>
  );
}