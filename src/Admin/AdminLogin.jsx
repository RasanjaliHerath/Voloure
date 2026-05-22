import { useState } from "react";
<<<<<<< HEAD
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
=======
import { useNavigate } from "react-router-dom"; // <-- Added for redirect

function AdminLogin({ setToken }) {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState("");
  const [showPassword, setShowPassword] = useState(false);

  const navigate = useNavigate(); // <-- Added

  const handleLogin = async () => {
    if (!username || !password) {
      setError("Please fill in all fields");
      return;
    }

    setIsLoading(true);
    setError("");

    try {
      const response = await fetch("http://localhost/swigo/login.php", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ username, password })
      });

      const data = await response.json();

      if (data.success) {
        localStorage.setItem("adminToken", data.token);
        setToken(data.token);
        navigate("/admin/auth"); // <-- Redirect to admin auth page
      } else {
        setError(data.message || "Login failed");
      }
    } catch (err) {
      setError("Connection error. Please try again.");
    } finally {
      setIsLoading(false);
    }
  };

  const handleKeyPress = (e) => {
    if (e.key === 'Enter') {
      handleLogin();
    }
  };

  return (
    <div style={{
      minHeight: '100vh',
      background: 'linear-gradient(180deg, rgba(255,245,235,1) 0%, rgba(255,236,224,1) 50%, rgba(255,250,248,1) 100%)',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      padding: '20px',
      position: 'relative',
      overflow: 'hidden',
      fontFamily: 'system-ui, -apple-system, sans-serif'
    }}>
      {/* Background Effects */}
      <div style={{
        position: 'absolute',
        top: 0,
        left: 0,
        right: 0,
        bottom: 0,
        background: 'radial-gradient(circle at 20% 50%, rgba(212, 175, 55, 0.1) 0%, transparent 50%), radial-gradient(circle at 80% 20%, rgba(212, 175, 55, 0.1) 0%, transparent 50%)',
        zIndex: 1,
      }}></div>
      
      {/* Main Form Card */}
      <div style={{
        backgroundColor: 'rgba(255, 255, 255, 0.05)',
        backdropFilter: 'blur(20px)',
        border: '1px solid rgba(212, 175, 55, 0.3)',
        borderRadius: '20px',
        padding: '40px',
        width: '100%',
        maxWidth: '420px',
        position: 'relative',
        zIndex: 10,
        boxShadow: '0 20px 60px rgba(0, 0, 0, 0.3), 0 0 40px rgba(212, 175, 55, 0.1)',
        transition: 'all 0.3s ease',
      }}>
        {/* Header */}
        <div style={{ textAlign: 'center', marginBottom: '40px' }}>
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

        {/* Error Message */}
        {error && (
          <div style={{
            backgroundColor: 'rgba(220, 53, 69, 0.1)',
            border: '1px solid rgba(220, 53, 69, 0.3)',
            borderRadius: '8px',
            padding: '12px 16px',
            color: '#f1263aff',
            fontSize: '14px',
            marginBottom: '20px',
            textAlign: 'center',
            backdropFilter: 'blur(10px)',
          }}>
            ⚠️ {error}
          </div>
        )}

        {/* Username Field */}
        <div style={{ marginBottom: '24px', position: 'relative' }}>
          <label style={{
            display: 'block',
            color: '#000',
            fontSize: '14px',
            fontWeight: '500',
            marginBottom: '8px',
            textTransform: 'uppercase',
            letterSpacing: '0.5px',
          }}>
            Username
          </label>
          <div style={{ position: 'relative' }}>
            <input
              type="text"
              placeholder="Enter your username"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              onKeyPress={handleKeyPress}
              disabled={isLoading}
              style={{
                width: '100%',
                padding: '16px 20px',
                border: '2px solid rgba(212, 175, 55, 0.3)',
                borderRadius: '12px',
                backgroundColor: 'rgba(255, 255, 255, 0.1)',
                color: '#6b7280',
                fontSize: '16px',
                fontWeight: '400',
                outline: 'none',
                transition: 'all 0.3s ease',
                backdropFilter: 'blur(10px)',
                boxSizing: 'border-box',
              }}
              onFocus={(e) => {
                e.target.style.borderColor = '#fa6007ff';
                e.target.style.backgroundColor = 'rgba(255, 255, 255, 0.15)';
                e.target.style.boxShadow = '0 0 20px rgba(212, 175, 55, 0.3)';
                e.target.style.transform = 'scale(1.02)';
              }}
              onBlur={(e) => {
                e.target.style.borderColor = 'rgba(207, 104, 44, 0.75)';
                e.target.style.backgroundColor = 'rgba(255, 255, 255, 0.1)';
                e.target.style.boxShadow = 'none';
                e.target.style.transform = 'scale(1)';
              }}
            />
            <span style={{
              position: 'absolute',
              right: '16px',
              top: '50%',
              transform: 'translateY(-50%)',
              color: 'rgba(39, 36, 36, 0.9)',
              fontSize: '18px',
            }}>
              🍔
            </span>
          </div>
        </div>

        {/* Password Field */}
        <div style={{ marginBottom: '24px', position: 'relative' }}>
          <label style={{
            display: 'block',
            color: '#000',
            fontSize: '14px',
            fontWeight: '500',
            marginBottom: '8px',
            textTransform: 'uppercase',
            letterSpacing: '0.5px',
          }}>
            Password
          </label>
          <div style={{ position: 'relative' }}>
            <input
              type={showPassword ? "text" : "password"}
              placeholder="Enter your password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              onKeyPress={handleKeyPress}
              disabled={isLoading}
              style={{
                width: '100%',
                padding: '16px 20px',
                border: '2px solid rgba(212, 175, 55, 0.3)',
                borderRadius: '12px',
                backgroundColor: 'rgba(255, 255, 255, 0.1)',
                color: '#6b7280',
                fontSize: '16px',
                fontWeight: '400',
                outline: 'none',
                transition: 'all 0.3s ease',
                backdropFilter: 'blur(10px)',
                boxSizing: 'border-box',
              }}
              onFocus={(e) => {
                e.target.style.borderColor = '#f07109ff';
                e.target.style.backgroundColor = 'rgba(255, 255, 255, 0.15)';
                e.target.style.boxShadow = '0 0 20px rgba(212, 175, 55, 0.3)';
                e.target.style.transform = 'scale(1.02)';
              }}
              onBlur={(e) => {
                e.target.style.borderColor = 'rgba(214, 96, 49, 0.77)';
                e.target.style.backgroundColor = 'rgba(255, 255, 255, 0.1)';
                e.target.style.boxShadow = 'none';
                e.target.style.transform = 'scale(1)';
              }}
            />
            <div style={{ position: 'absolute', right: 8, top: '50%', transform: 'translateY(-50%)', display: 'flex', gap: 8 }}>
            

          
            </div>
          </div>
        </div>

        {/* Login Button */}
        <button
          onClick={handleLogin}
          disabled={isLoading}
          style={{
            width: '100%',
            padding: '18px',
            background: isLoading ? 
              'linear-gradient(90deg, rgba(255,122,24,0.75) 0%, rgba(255,61,0,0.75) 100%)' :
              'linear-gradient(90deg, #ff7a18 0%, #ff3d00 50%, #c20000 100%)',
            border: 'none',
            borderRadius: '12px',
            color: '#fff',
            fontSize: '16px',
            fontWeight: 'bold',
            cursor: isLoading ? 'not-allowed' : 'pointer',
            transition: 'all 0.3s ease',
            textTransform: 'uppercase',
            letterSpacing: '1px',
            position: 'relative',
            overflow: 'hidden',
            marginTop: '8px',
            opacity: isLoading ? 0.7 : 1,
          }}
          onMouseEnter={(e) => {
            if (!isLoading) {
              e.target.style.transform = 'translateY(-2px)';
              e.target.style.boxShadow = '0 10px 30px rgba(212, 175, 55, 0.4)';
            }
          }}
          onMouseLeave={(e) => {
            if (!isLoading) {
              e.target.style.transform = 'translateY(0)';
              e.target.style.boxShadow = 'none';
            }
          }}
        >
          {isLoading ? (
            <span style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '8px' }}>
              <span style={{
                width: '20px',
                height: '20px',
                border: '2px solid rgba(26, 26, 26, 0.3)',
                borderTop: '2px solid #fff',
                borderRadius: '50%',
                animation: 'spin 1s linear infinite',
                display: 'inline-block',
              }}></span>
              Signing In...
            </span>
          ) : (
            'Sign In'
          )}
        </button>

        {/* Forgot Password Link */}
        <div style={{ textAlign: 'center', marginTop: '24px' }}>
          {/* <a
            href="#"
            style={{
              color: '#d4af37',
              textDecoration: 'none',
              fontSize: '14px',
              fontWeight: '500',
              transition: 'color 0.3s ease',
            }}
            onMouseEnter={(e) => {
              e.target.style.color = '#b8941f';
            }}
            onMouseLeave={(e) => {
              e.target.style.color = '#d4af37';
            }}
          >
            Forgot your password?
          </a> */}
        </div>

        {/* Footer */}
        <div style={{
          textAlign: 'center',
          marginTop: '32px',
          paddingTop: '24px',
          borderTop: '1px solid rgba(255, 255, 255, 0.1)',
        }}>
          <p style={{
            color: 'rgba(255, 255, 255, 0.6)',
            fontSize: '12px',
            margin: '0',
          }}>
            © 2025 IDET (Private) Limited. Secure Admin Access.
          </p>
        </div>
      </div>

      {/* CSS Animations */}
      <style jsx>{`
        @keyframes pulse {
          0%, 100% { transform: scale(1); }
          50% { transform: scale(1.05); }
        }
        
        @keyframes spin {
          0% { transform: rotate(0deg); }
          100% { transform: rotate(360deg); }
        }
        
        input::placeholder {
          color: rgba(107, 114, 128, 0.6);
        }
      `}</style>
    </div>
  );
}

export default AdminLogin;
>>>>>>> a69a8d52ec3859a667f2e97e54c066d318036fea
