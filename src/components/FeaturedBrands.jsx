import React from "react";

export default function WhyChooseUs({ className = "" }) {
  const items = [
    { icon: "🚚", title: "Fast Delivery", subtitle: "24/7 around the city" },
    { icon: "🕒", title: "Always Open", subtitle: "Order anytime" },
    { icon: "👨‍🍳", title: "Best Chefs", subtitle: "Top rated team" },
    { icon: "🥬", title: "Fresh Product", subtitle: "Daily sourced" },
  ];

  return (
    <section
      className={`container rounded-3xl border bg-primary/5 px-6 py-12 text-center ${className}`}
      aria-labelledby="why-choose-us"
    >
      <h2 id="why-choose-us" className="font-display text-3xl font-extrabold">
        Why Choose Us?
      </h2>

      <div className="mx-auto mt-8 grid max-w-4xl grid-cols-2 gap-6 md:grid-cols-4">
        {items.map((it) => (
          <div
            key={it.title}
            className="rounded-2xl border bg-white p-6 text-left shadow-sm"
          >
            <div className="text-2xl">{it.icon}</div>
            <div className="mt-3 font-semibold">{it.title}</div>
            <div className="text-sm text-neutral-600">{it.subtitle}</div>
          </div>
        ))}
      </div>
    </section>
  );
}
