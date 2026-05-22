import React, { useEffect, useState } from "react";

export default function SignatureDishes() {
  const [signatureDishes, setSignatureDishes] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showAllSignature, setShowAllSignature] = useState(false);
const initialVisible = 4;

  const phoneNumber = "94771234567";

  useEffect(() => {
    async function fetchSignatureDishes() {
      try {
        const res = await fetch(
          "http://localhost/swigo/casualdining.php?section=casualDining&type=Signature%20Dish"
        );
        const data = await res.json();
        if (data.items) {
          setSignatureDishes(data.items);
        } else {
          console.error("Invalid data format", data);
        }
      } catch (error) {
        console.error("Error fetching Signature Dishes:", error);
      } finally {
        setLoading(false);
      }
    }

    fetchSignatureDishes();
  }, []);

  if (loading) {
    return (
      <section className="container mx-auto py-14 px-4 text-center">
        <p>Loading Signature Dishes...</p>
      </section>
    );
  }

  return (
    <section id="signature" className="container mx-auto py-14 px-4">
      <div className="relative">
        <div className="flex items-center justify-center">
          <h2 className="font-display text-3xl font-extrabold">
            Signature Dishes
          </h2>
        </div>
        {signatureDishes.length > initialVisible && (
  <div className="absolute right-0 top-0">
    <button
      onClick={() => setShowAllSignature((v) => !v)}
      className="ml-4 rounded-md bg-gradient-to-r from-orange-500 to-red-500 px-3 py-2 text-sm font-semibold text-white shadow hover:opacity-90 transition"
      aria-expanded={showAllSignature}
    >
      {showAllSignature
        ? "Show Less"
        : `View All (${signatureDishes.length})`}
    </button>
  </div>
)}

      </div>

      <div className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {(showAllSignature
          ? signatureDishes
          : signatureDishes.slice(0, initialVisible)
        ).map((d) => {
          const message = `Hi, I want to order: ${d.title} for Rs. ${d.price}`;
          const whatsappLink = `https://wa.me/${phoneNumber}?text=${encodeURIComponent(
            message
          )}`;

          return (
            <div
              key={d.id}
              className="group relative overflow-hidden rounded-2xl bg-white shadow-md transition-transform hover:shadow-lg hover:-translate-y-1"
            >
              <div className="relative overflow-hidden">
                {d.offerLabel && (
                  <span className="absolute left-3 top-3 z-10 rounded-full bg-orange-600 px-3 py-1 text-xs font-semibold text-white shadow">
                    {d.offerLabel}
                  </span>
                )}

                <img
                  src={`http://localhost/swigo/${d.image}`}
                  alt={d.title}
                  className="h-44 w-full object-cover transition-transform duration-300 group-hover:scale-105"
                />

                <div className="absolute inset-0 -z-10 rounded-2xl bg-gradient-to-br from-red-300 to-amber-200 opacity-0 transition-opacity group-hover:opacity-80" />
              </div>

              <div className="p-4">
                <div className="flex items-start justify-between">
                  <div>
                    <div className="font-semibold">{d.title}</div>
                    <div className="mt-1 text-sm text-muted-foreground">
                      {d.description}
                    </div>
                  </div>
                  <div className="shrink-0 rounded-md bg-orange-100 px-2 py-1 text-base font-bold text-orange-600">
                    Rs. {d.price}
                  </div>
                </div>

                <div className="mt-2 flex items-center justify-between text-sm">
                  {d.originalPrice && Number(d.originalPrice) > Number(d.price) ? (
                    <div className="flex items-center gap-2">
                      <span className="text-neutral-400 line-through">
                        Rs. {Number(d.originalPrice).toFixed(2)}
                      </span>
                      <span className="text-red-500 font-semibold">
                        Save Rs. {(Number(d.originalPrice) - Number(d.price)).toFixed(2)}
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
