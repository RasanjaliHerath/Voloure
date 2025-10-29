import React, { useEffect, useState } from "react";

export default function StaffSection({ initialVisible = 3 }) {
  const [staff, setStaff] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showAll, setShowAll] = useState(false);
  const [total, setTotal] = useState(0);

  useEffect(() => {
    fetchStaff();
  }, []);

  const fetchStaff = async () => {
    setLoading(true);
    try {
      const response = await fetch(
        `http://localhost/swigo/chefeventmanager.php?page=1&pageSize=20`
      );
      const data = await response.json();
      setStaff(data.items);
      setTotal(data.total);
    } catch (error) {
      console.error("Failed to fetch staff:", error);
    }
    setLoading(false);
  };

  const visibleStaff = showAll ? staff : staff.slice(0, initialVisible);

  return (
    <section className="overflow-hidden rounded-2xl border bg-gradient-to-r from-orange-50 to-white p-6 shadow-sm">
      <div className="flex items-start justify-between">
        <div>
          <h3 className="text-2xl font-semibold text-amber-600">Our Kitchen & Staff</h3>
          <p className="mt-1 text-sm text-gray-600">
            Meet the passionate team crafting Swigo’s signature flavors.
          </p>
        </div>

        {staff.length > initialVisible && (
          <button
            onClick={() => setShowAll((v) => !v)}
            className="rounded-md bg-amber-100 px-3 py-2 text-sm font-medium text-amber-700 transition hover:bg-amber-200"
            aria-expanded={showAll}
          >
            {showAll ? "Show Less" : `View All (${total})`}
          </button>
        )}
      </div>

      {loading ? (
        <p className="mt-6 text-gray-500">Loading...</p>
      ) : (
        <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {visibleStaff.map((s) => (
            <article
              key={s.id}
              className="group rounded-2xl border border-amber-100 bg-white/80 p-4 transition-transform hover:-translate-y-1 hover:shadow-lg"
            >
              <div className="flex items-center gap-4">
              <img
  src={s.image ? `http://localhost/swigo/${s.image}` : "https://via.placeholder.com/80"}
  alt={s.name}
  className="h-20 w-20 rounded-lg object-cover shadow-sm"
/>

                <div>
                  <p className="font-semibold text-gray-800">{s.name}</p>
                  <p className="text-sm text-gray-500">
                    {s.position} · {s.major_in}
                  </p>
                </div>
              </div>

              <p className="mt-3 text-sm text-gray-600">{s.description}</p>

              <div className="mt-4 flex items-center justify-between">
                <a
                  href={`mailto:${s.email}`}
                  className="inline-flex items-center gap-2 rounded-md bg-amber-50 px-3 py-2 text-sm text-amber-700 transition hover:bg-amber-100"
                >
                  Email
                </a>

                <div className="flex items-center gap-2 text-sm text-gray-500">
                  <span>{s.position}</span>
                </div>
              </div>
            </article>
          ))}
        </div>
      )}
    </section>
  );
}
