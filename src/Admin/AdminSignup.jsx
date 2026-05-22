import { useState } from "react";
import { motion } from "framer-motion";
import { Eye, EyeOff, ShieldCheck, Sparkles } from "lucide-react";
import { useNavigate } from "react-router-dom";

export default function AdminSignup() {
  const navigate = useNavigate();
  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
    confirmPassword: ""
  });

  const [showPassword, setShowPassword] = useState(false);

  const handleSubmit = async (e) => {
  e.preventDefault();

  if (form.password !== form.confirmPassword) {
    alert("Passwords do not match ❌");
    return;
  }

  try {
    const response = await fetch("http://localhost/valoure/admin.php", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(form),
    });

    const data = await response.json();

    if (data.status === "success") {
      alert("Admin account created successfully 🔐");

      // 🔁 Redirect to login page after signup
      navigate("/admin/signin");

    } else {
      alert(data.message);
    }
  } catch (error) {
    console.error(error);
    alert("Server error ❌");
  }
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
            <span className="text-sm text-[#d4a5a5]">Admin Access</span>
          </div>

          <h1 className="font-['Playfair_Display'] text-3xl mb-2">
            Create Admin Account
          </h1>

          <p className="text-gray-600 text-sm">
            Secure access to manage Valoure platform
          </p>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="space-y-5">

          {/* Name */}
          <input
            type="text"
            placeholder="Full Name"
            required
            value={form.name}
            onChange={(e) => setForm({ ...form, name: e.target.value })}
            className="w-full p-4 rounded-2xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-[#d4a5a5]"
          />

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

          {/* Confirm Password */}
          <input
            type="password"
            placeholder="Confirm Password"
            required
            value={form.confirmPassword}
            onChange={(e) =>
              setForm({ ...form, confirmPassword: e.target.value })
            }
            className="w-full p-4 rounded-2xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-[#d4a5a5]"
          />

          {/* Button */}
          <button
            type="submit"
            className="w-full bg-[#d4a5a5] hover:bg-[#c19595] text-white py-4 rounded-full shadow-lg flex items-center justify-center gap-2"
          >
            Create Admin <Sparkles className="w-4 h-4" />
          </button>
        </form>

        {/* Footer */}
       {/* Footer */}
<p className="text-center text-sm text-gray-500 mt-6">
  Already have access?{" "}
  <span
    onClick={() => navigate("/admin/signin")}
    className="text-[#d4a5a5] cursor-pointer hover:underline"
  >
    Login
  </span>
</p>

      </motion.div>
    </div>
  );
}