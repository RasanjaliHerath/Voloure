import React, { useState } from "react";

export default function HeaderSidebar({ section, setSection, counts, setQuery, onLogout }) {
  const [open, setOpen] = useState(false); // for mobile sidebar toggle

  return (
    <>
      {/* 🔸 HEADER */}
      <header className="w-full bg-gradient-to-r from-orange-400 to-orange-600 text-white shadow-sm fixed top-0 left-0 z-50 h-14 flex items-center">
        <div className="max-w-7xl mx-auto flex items-center justify-between px-4 w-full">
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
              <div className="text-sm font-semibold leading-tight">Restaurant Admin</div>
              <div className="text-[10px] text-white/70">Manage menus & staff</div>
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

      {/* 🔸 MOBILE MENU TOGGLE BAR (below header) */}
      <div
        className="md:hidden fixed left-0 w-full z-40 bg-gradient-to-r from-orange-100 to-red-100 shadow-sm flex justify-between items-center px-4 py-2"
        style={{ top: "56px" }} // directly below header
      >
        <h1 className="text-base font-semibold text-orange-700">Menu</h1>
        <button
          onClick={() => setOpen(!open)}
          className="text-orange-600 text-2xl focus:outline-none absolute right-4"
        >
          {open ? "✖" : "☰"}
        </button>
      </div>

      {/* 🔸 SIDEBAR */}
      <aside
        className={`fixed md:static left-0 h-full w-64 bg-gradient-to-b from-orange-100 via-orange-50 to-red-100 border-r shadow-sm transform transition-transform duration-300 ease-in-out z-30 
        ${open ? "translate-x-0" : "-translate-x-full"} md:translate-x-0`}
        style={{
          top: "56px", // match header + mobile toggle bar
          height: "calc(100% - 56px)", // full height minus header
        }}
      >
        <div className="p-4 overflow-y-auto h-full">
          <div className="text-sm font-semibold text-orange-600 mb-4 uppercase tracking-wide">
            Manage
          </div>

          <nav className="space-y-2">
            <NavButton active={section === "fastFood"} onClick={() => { setSection("fastFood"); setOpen(false); }}>
              🍔 Fast Food
            </NavButton>

            <NavButton active={section === "casualDining"} onClick={() => { setSection("casualDining"); setOpen(false); }}>
              🍽️ Casual Dining
            </NavButton>

            <NavButton active={section === "cafes"} onClick={() => { setSection("cafes"); setOpen(false); }}>
              ☕ Cafés & Bakeries
            </NavButton>

            <div className="pt-4">
              <div className="text-xs font-semibold text-orange-600 uppercase mb-2">Offers</div>
              <NavButton active={section === "offers"} onClick={() => { setSection("offers"); setQuery(""); setOpen(false); }}>
                🎁 All Offers
              </NavButton>
            </div>

            <div className="pt-4">
              <div className="text-xs font-semibold text-orange-600 uppercase mb-2">Chefs & Event Managers</div>
              <NavButton active={section === "chefs"} onClick={() => { setSection("chefs"); setOpen(false); }}>
                👨‍🍳 Chefs & Event Managers
              </NavButton>
            </div>
          </nav>
        </div>
      </aside>

      {/* 🔸 OVERLAY for mobile */}
      {open && (
        <div
          className="fixed inset-0 bg-black bg-opacity-40 md:hidden z-20"
          onClick={() => setOpen(false)}
        />
      )}
    </>
  );
}

// 🔹 NavButton Component
function NavButton({ children, onClick, active }) {
  return (
    <button
      onClick={onClick}
      className={`w-full text-left px-3 py-2 rounded-md transition-all duration-200 ${
        active
          ? "bg-gradient-to-r from-orange-400 to-red-400 text-white shadow-sm"
          : "hover:bg-gradient-to-r hover:from-orange-200 hover:to-red-200 text-slate-700"
      }`}
    >
      <div className="flex items-center justify-between">{children}</div>
    </button>
  );
}
