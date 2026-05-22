import React from "react";

export default function Header({ onLogout }) {
  return (
    <header className="w-full bg-gradient-to-r from-orange-400 to-orange-600 text-white shadow-sm">
      <div className="max-w-7xl mx-auto flex items-center justify-between px-4 py-2">
        {/* Logo + Title */}
        <div className="flex items-center gap-2">
          <div
            style={{
              width: "40px",
              height: "40px",
              background: "linear-gradient(90deg, #fd5304ff 0%, #f83807ff 100%)",
              borderRadius: "10px",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              fontSize: "20px",
              fontWeight: "bold",
              color: "#fff",
            }}
          >
            🍔
          </div>
          <div>
            <div className="text-sm font-semibold leading-tight">
              Restaurant Admin
            </div>
            <div className="text-[10px] text-white/70">
              Manage menus & staff
            </div>
          </div>
        </div>

        {/* Logout Button */}
        <button
          onClick={onLogout}
          className="bg-white text-orange-600 text-sm px-3 py-1 rounded-md font-medium hover:bg-orange-50 transition"
        >
          Logout
        </button>
      </div>
    </header>
  );
}
