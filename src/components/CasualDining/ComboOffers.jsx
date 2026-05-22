import React, { useEffect, useState } from "react";

export default function ComboOffers() {
  const [combos, setCombos] = useState([]);
  const [loading, setLoading] = useState(true);
  const phoneNumber = "94771234567";

  useEffect(() => {
    fetch("http://localhost/swigo/casualdining.php?endpoint=offers")
      .then((res) => res.json())
      .then((data) => {
        setCombos(data.items || []);
        setLoading(false);
      })
      .catch((err) => {
        console.error("Error fetching offers:", err);
        setLoading(false);
      });
  }, []);

  if (loading) return <p className="text-center py-10">Loading...</p>;

  return (
    <section className="container mx-auto py-14">
      <h2 className="font-display text-3xl font-extrabold">
        Combo Meals & Special Offers
      </h2>

      <div className="mt-6 grid gap-6 sm:grid-cols-2">
        {combos.map((c) => {
          const message = `Hi, I want to grab the deal: ${c.title}${
            c.price && parseFloat(c.price) > 0 ? ` for Rs. ${c.price}` : ""
          }`;
          const whatsappLink = `https://wa.me/${phoneNumber}?text=${encodeURIComponent(
            message
          )}`;

          return (
            <div
              key={c.id}
              className="relative overflow-hidden rounded-2xl p-6"
              style={{ background: "linear-gradient(90deg,#ff7a59,#ffb86b)" }}
            >
              <div className="flex items-start justify-between">
                <div>
                  <div className="text-sm font-semibold">{c.subtitle}</div>
                  <div className="mt-2 text-2xl font-extrabold">{c.title}</div>
                  <div className="mt-2 text-sm">{c.description}</div>
                </div>
                {c.price && parseFloat(c.price) > 0 && (
                  <div className="text-2xl font-bold">Rs. {c.price}</div>
                )}
              </div>

              <div className="mt-4 flex items-center gap-4">
                <a
                  href={whatsappLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="rounded-full bg-white px-5 py-3 font-semibold shadow hover:opacity-90 transition"
                >
                  Grab Deal
                </a>
                <div className="text-sm">Limited Time</div>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
