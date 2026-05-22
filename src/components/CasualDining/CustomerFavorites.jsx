import React, { useEffect, useState } from "react";

export default function CustomerFavorites() {
  const [favorites, setFavorites] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showAllFavorites, setShowAllFavorites] = useState(false);
  const initialVisible = 4;
  const phoneNumber = "94771234567";

  useEffect(() => {
    async function fetchFavorites() {
      try {
        const res = await fetch(
         "http://localhost/swigo/casualdining.php?section=casualDining&type=Customer%20Favourite"

        );
        const data = await res.json();
        if (data.items) {
          setFavorites(data.items);
        } else {
          console.error("Invalid data format", data);
        }
      } catch (error) {
        console.error("Error fetching Customer Favorites:", error);
      } finally {
        setLoading(false);
      }
    }

    fetchFavorites();
  }, []);

  if (loading) {
    return (
      <section className="container mx-auto py-14 text-center">
        <p>Loading Customer Favorites...</p>
      </section>
    );
  }

  return (
    <section className="container mx-auto py-14 px-4">
      <div className="relative">
        <div className="flex items-center justify-center">
          <h2 className="font-display text-3xl font-extrabold">
            Customer Favorites
          </h2>
        </div>

        {favorites.length > initialVisible && (
          <div className="absolute right-0 top-0">
            <button
              onClick={() => setShowAllFavorites((v) => !v)}
              className="ml-4 rounded-md bg-gradient-to-r from-orange-500 to-red-500 px-3 py-2 text-sm font-semibold text-white shadow hover:opacity-90 transition"
              aria-expanded={showAllFavorites}
            >
              {showAllFavorites
                ? "Show Less"
                : `View All (${favorites.length})`}
            </button>
          </div>
        )}
      </div>

      <div className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {(showAllFavorites
          ? favorites
          : favorites.slice(0, initialVisible)
        ).map((f) => {
          const message = `Hi, I want to order: ${f.title} for Rs. ${f.price}`;
          const whatsappLink = `https://wa.me/${phoneNumber}?text=${encodeURIComponent(
            message
          )}`;

          return (
            <div
              key={f.id}
              className="group relative overflow-hidden rounded-2xl bg-white shadow-md transition-transform hover:shadow-lg hover:-translate-y-1"
            >
              <div className="relative overflow-hidden">
                {/* Show offer label if available */}
                {f.offerLabel && (
                  <span className="absolute left-3 top-3 z-10 rounded-full bg-orange-600 px-3 py-1 text-xs font-semibold text-white shadow">
                    {f.offerLabel}
                  </span>
                )}

                <img
                  src={`http://localhost/swigo/${f.image}`}
                  alt={f.title}
                  className="h-44 w-full object-cover transition-transform duration-300 group-hover:scale-105"
                />

                <div className="absolute inset-0 -z-10 rounded-2xl bg-gradient-to-br from-red-300 to-amber-200 opacity-0 transition-opacity group-hover:opacity-80" />
              </div>

              <div className="p-4">
                <div className="flex items-start justify-between">
                  <div>
                    <div className="font-semibold">{f.title}</div>
                    <div className="mt-1 text-sm text-muted-foreground">
                      {f.description}
                    </div>
                  </div>
                  <div className="shrink-0 rounded-md bg-orange-100 px-2 py-1 text-base font-bold text-orange-600">
                    Rs. {f.price}
                  </div>
                </div>

                <div className="mt-2 flex items-center justify-between text-sm">
                  {f.originalPrice && Number(f.originalPrice) > Number(f.price) ? (
                    <div className="flex items-center gap-2">
                      <span className="text-neutral-400 line-through">
                        Rs. {Number(f.originalPrice).toFixed(2)}
                      </span>
                      <span className="text-red-500 font-semibold">
                        Save Rs.{" "}
                        {(Number(f.originalPrice) - Number(f.price)).toFixed(2)}
                      </span>
                    </div>
                  ) : (
                    <div />
                  )}

                  <a
                    href={whatsappLink}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="rounded-full bg-gradient-to-r from-orange-500 to-red-500 px-4 py-2 text-sm font-semibold text-white shadow hover:opacity-90 transition"
                  >
                    Buy
                  </a>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
