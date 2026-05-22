import { useState } from "react";
<<<<<<< HEAD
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
=======
import { Link } from "react-router-dom";

function AdminSignup({ onSignupSuccess }) {
  const [formData, setFormData] = useState({
    username: "",
    password: "",
    confirmPassword: "",
    email: "",
    fullName: "",
  });
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [passwordStrength, setPasswordStrength] = useState(0);

  const validatePassword = (password) => {
    let strength = 0;
    if (password.length >= 8) strength++;
    if (/[A-Z]/.test(password)) strength++;
    if (/[a-z]/.test(password)) strength++;
    if (/[0-9]/.test(password)) strength++;
    if (/[^A-Za-z0-9]/.test(password)) strength++;
    return strength;
  };

  const handleInputChange = (field, value) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
    setError("");

    if (field === "password") {
      setPasswordStrength(validatePassword(value));
    }
  };

  const validateForm = () => {
    const { username, password, confirmPassword, email, fullName } = formData;

    if (!username || !password || !confirmPassword || !email || !fullName) {
      return "Please fill in all fields";
    }
    if (username.length < 3) return "Username must be at least 3 characters long";
    if (password.length < 8) return "Password must be at least 8 characters long";
    if (password !== confirmPassword) return "Passwords do not match";
    if (!/\S+@\S+\.\S+/.test(email)) return "Please enter a valid email address";

    return null;
  };

  const handleSignup = async () => {
    const validationError = validateForm();
    if (validationError) {
      setError(validationError);
      return;
    }

    setIsLoading(true);
    setError("");
    setSuccess("");

    try {
      const response = await fetch("http://localhost/swigo/signup.php", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          username: formData.username,
          password: formData.password,
          email: formData.email,
          fullName: formData.fullName,
        }),
      });

      const data = await response.json();

      if (data.success) {
        setSuccess("🎉 Account created successfully! You can now login.");
        setFormData({ username: "", password: "", confirmPassword: "", email: "", fullName: "" });

        if (onSignupSuccess) {
          setTimeout(() => onSignupSuccess("login"), 2000);
        }
      } else {
        setError(data.message || "Signup failed. Try again.");
      }
    } catch (err) {
      // eslint-disable-next-line no-console
      console.error("Signup error:", err);
      setError("⚠️ Connection error. Please check XAMPP and try again.");
    } finally {
      setIsLoading(false);
    }
  };

  const handleKeyDown = (e) => {
    if (e.key === "Enter") {
      handleSignup();
    }
  };

  const getPasswordStrengthColor = () => {
    if (passwordStrength <= 1) return "#ff4757";
    if (passwordStrength <= 2) return "#ffa502";
    if (passwordStrength <= 3) return "#ffb429";
    if (passwordStrength <= 4) return "#3ed145";
    return "#27ae60";
  };

  const getPasswordStrengthText = () => {
    if (passwordStrength <= 1) return "Weak";
    if (passwordStrength <= 2) return "Fair";
    if (passwordStrength <= 3) return "Good";
    if (passwordStrength <= 4) return "Strong";
    return "Very Strong";
  };

  return (
    <div
      style={{
        minHeight: "100vh",
        background: "linear-gradient(180deg, rgba(255,245,235,1) 0%, rgba(255,236,224,1) 50%, rgba(255,250,248,1) 100%)",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        padding: "20px",
        fontFamily: "system-ui, -apple-system, sans-serif",
      }}
    >
      <div
        style={{
          backgroundColor: "rgba(255,255,255,0.05)",
          border: "1px solid rgba(255,107,58,0.12)",
          borderRadius: "20px",
          padding: "40px",
          maxWidth: "480px",
          width: "100%",
        }}
      >
        <div style={{ textAlign: 'center', marginBottom: '20px' }}>
          <div style={{
            width: '60px',
            height: '60px',
            background: 'linear-gradient(90deg, #ff7a18 0%, #ff3d00 50%)',
            borderRadius: '15px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            margin: '0 auto 20px auto',
            fontSize: '28px',
            fontWeight: 'bold',
            color: '#fff',
            animation: 'pulse 2s infinite',
          }}>
            🍔
          </div>
          <h1 style={{
            color: '#ec660cff',
            fontSize: '28px',
            fontWeight: 'bold',
            margin: '0 0 8px 0',
            textShadow: '0 2px 6px rgba(0,0,0,0.12)'
          }}>
            SWIGO ADMIN
          </h1>
          <p style={{
            color: '#8d5027ff',
            fontSize: '16px',
            margin: '0',
            fontWeight: '400',
          }}>
            Restaurant Management Portal
          </p>
        </div>

        {error && <div style={{ color: "red", textAlign: "center", marginBottom: "10px" }}>{error}</div>}
        {success && <div style={{ color: "lime", textAlign: "center", marginBottom: "10px" }}>{success}</div>}

  {["fullName", "email", "username"].map((field, i) => (
          <input
            key={i}
            type={field === "email" ? "email" : "text"}
            placeholder={field === "fullName" ? "Full Name" : field === "email" ? "Email" : "Username"}
            value={formData[field]}
            onChange={(e) => handleInputChange(field, e.target.value)}
            onKeyDown={handleKeyDown}
            style={{
              width: "100%",
              padding: "12px",
              margin: "8px 0",
              borderRadius: "8px",
              border: "1px solid #fa9464ff",
              background: "#ecc9c98a",
              color: "#000",
              transition: 'box-shadow 180ms ease, border-color 180ms ease'
            }}
            onFocus={(e) => {
              e.target.style.outline = 'none';
              e.target.style.border = '2px solid #ff7a18';
              e.target.style.boxShadow = '0 6px 18px rgba(255,122,24,0.18)';
            }}
            onBlur={(e) => {
              e.target.style.outline = 'none';
              e.target.style.border = '1px solid #fa9464ff';
              e.target.style.boxShadow = 'none';
              e.target.style.color = '#000';
            }}
            onInput={(e) => { e.target.style.border = '2px solid #ff7a18'; e.target.style.boxShadow = '0 6px 18px rgba(255,122,24,0.12)'; }}
          />
        ))}

        <div style={{ display: "flex", alignItems: "center", marginBottom: "8px" }}>
          <div style={{ position: "relative", flex: 1 }}>
            <input
              type={showPassword ? "text" : "password"}
              placeholder="Password"
              value={formData.password}
              onChange={(e) => handleInputChange("password", e.target.value)}
              onKeyDown={handleKeyDown}
              style={{
                width: "100%",
                padding: "12px 44px 12px 12px",
                borderRadius: "8px",
                border: "1px solid #fa9464ff",
                background: "#ecc9c98a",
                color: "#000",
                transition: 'box-shadow 180ms ease, border-color 180ms ease'
              }}
              onFocus={(e) => { e.target.style.outline = 'none'; e.target.style.border = '2px solid #ff7a18'; e.target.style.boxShadow = '0 6px 18px rgba(255,122,24,0.18)'; }}
              onBlur={(e) => { e.target.style.outline = 'none'; e.target.style.border = '1px solid #fa9464ff'; e.target.style.boxShadow = 'none'; e.target.style.color = '#000'; }}
              onInput={(e) => { e.target.style.border = '1px solid #f57f2bff'; e.target.style.boxShadow = '0 6px 18px rgba(255,122,24,0.12)'; }}
            />
            <div style={{ position: "absolute", right: 8, top: "50%", transform: "translateY(-50%)", display: "flex", gap: 8 }}>


              {/* eye toggle */}
              {/* <button type="button" onClick={() => setShowPassword(!showPassword)} aria-label={showPassword ? "Hide password" : "Show password"} style={{ background: "transparent", border: "none", padding: 0, display: "flex", alignItems: "center" }}>
                {showPassword ? (
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden>
                    <path d="M2 12s4-8 10-8 10 8 10 8-4 8-10 8S2 12 2 12z" stroke="#524d4dff" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                    <path d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" stroke="#615e5eff" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                ) : (
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden>
                    <path d="M17.94 17.94A10.94 10.94 0 012 12s4-8 10-8c2.2 0 4.24.62 5.94 1.7M3 3l18 18" stroke="#685f5fff" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                    <path d="M9.88 9.88A3 3 0 0114.12 14.12" stroke="#4e4848ff" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                )}
              </button> */}
            </div>
          </div>
        </div>

        <div style={{ display: "flex", alignItems: "center" }}>
          <div style={{ position: "relative", flex: 1 }}>
            <input
              type={showConfirmPassword ? "text" : "password"}
              placeholder="Confirm Password"
              value={formData.confirmPassword}
              onChange={(e) => handleInputChange("confirmPassword", e.target.value)}
              onKeyDown={handleKeyDown}
              style={{
                width: "100%",
                padding: "12px 44px 12px 12px",
                borderRadius: "8px",
                border: "1px solid #fa9464ff",
                background: "#ecc9c98a",
                color: "#000",
                transition: 'box-shadow 180ms ease, border-color 180ms ease'
              }}
              onFocus={(e) => { e.target.style.outline = 'none'; e.target.style.border = '1px solid #ff7a18'; e.target.style.boxShadow = '0 6px 18px rgba(255,122,24,0.18)'; }}
              onBlur={(e) => { e.target.style.outline = 'none'; e.target.style.border = '1px solid #eb5611ff'; e.target.style.boxShadow = 'none'; e.target.style.color = '#000'; }}
              onInput={(e) => { e.target.style.border = '2px solid #ff7a18'; e.target.style.boxShadow = '0 6px 18px rgba(255,122,24,0.12)'; }}
            />
            <div style={{ position: "absolute", right: 8, top: "50%", transform: "translateY(-50%)", display: "flex", gap: 8 }}>
           

              {/* <button type="button" onClick={() => setShowConfirmPassword(!showConfirmPassword)} aria-label={showConfirmPassword ? "Hide confirm password" : "Show confirm password"} style={{ background: "transparent", border: "none", padding: 0, display: "flex", alignItems: "center" }}>
                {showConfirmPassword ? (
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden>
                    <path d="M2 12s4-8 10-8 10 8 10 8-4 8-10 8S2 12 2 12z" stroke="#3d3939ff" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                    <path d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" stroke="#383535ff" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                ) : (
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden>
                    <path d="M17.94 17.94A10.94 10.94 0 012 12s4-8 10-8c2.2 0 4.24.62 5.94 1.7M3 3l18 18" stroke="#524b4bff" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                    <path d="M9.88 9.88A3 3 0 0114.12 14.12" stroke="#3f3a3aff" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                )}
              </button> */}
            </div>
          </div>
        </div>

        {formData.password && (
          <div style={{ margin: "8px 0" }}>
            <div style={{ width: "100%", height: "4px", background: "#444", borderRadius: "2px" }}>
              <div style={{ width: `${(passwordStrength / 5) * 100}%`, height: "100%", background: getPasswordStrengthColor() }} />
            </div>
            <small style={{ color: getPasswordStrengthColor() }}>{getPasswordStrengthText()}</small>
          </div>
        )}

        <button
          onClick={handleSignup}
          disabled={isLoading}
          style={{
            marginTop: "16px",
            width: "100%",
            padding: "12px",
            borderRadius: "8px",
            border: "none",
            background: 'linear-gradient(90deg, #ff7a18 0%, #ff3d00 50%, #c20000 100%)',
            color: "#f7f0f0ff",
            fontWeight: "bold",
          }}
        >
          {isLoading ? "Creating..." : "Create Account"}
        </button>

        <p style={{ textAlign: "center", marginTop: "16px", color: "#bbb" }}>
          Already have an account? <Link to="/admin/signin" style={{ color: '#ff3d00', fontWeight: 700 }}>Sign In</Link>
        </p>
      </div>
    </div>
  );
}

export default AdminSignup;
>>>>>>> a69a8d52ec3859a667f2e97e54c066d318036fea
