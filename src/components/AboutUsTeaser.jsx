import React from "react";

const ITEMS = [
  {
    title: "Double Patty Veg Burger",
    subtitle: "Friday 50%",
    price: 6.5,
    image:
      "https://images.unsplash.com/photo-1550317138-10000687a72b?q=80&w=1200&auto=format&fit=crop",
    rating: 4.7,
  },
  {
    title: "Chicken Burger",
    price: 7.5,
    image:
      "https://images.unsplash.com/photo-1553979459-d2229ba7433b?q=80&w=1200&auto=format&fit=crop",
    rating: 4.7,
  },
  {
    title: "Classic Cola",
    price: 2.2,
    image:
      "https://images.unsplash.com/photo-1555400038-63f5ba517a47?q=80&w=1200&auto=format&fit=crop",
    rating: 4.7,
  },
  {
    title: "Pineapple Pizza",
    price: 10.99,
    image:
      "https://images.unsplash.com/photo-1513104890138-7c749659a591?q=80&w=1200&auto=format&fit=crop",
    rating: 4.7,
  },
];

export default function SpecialMenu({ className = "" }) {
  return (
    <section className={`container py-14 ${className}`} aria-labelledby="special-menu">
      <header className="text-center">
        <h2 id="special-menu" className="font-display text-3xl font-extrabold md:text-4xl">
          Special Menu
        </h2>
        <p className="mx-auto mt-2 max-w-2xl text-neutral-600">
          Our chef's picks for today. Tap buy to taste happiness.
        </p>
      </header>

      <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {ITEMS.map((item, idx) => (
          <article
            key={idx}
            className="group overflow-hidden rounded-xl border bg-white shadow-sm transition-shadow hover:shadow-md"
          >
            <div className="relative">
              {item.subtitle ? (
                <span className="absolute left-3 top-3 z-10 rounded-full bg-secondary px-3 py-1 text-xs font-semibold text-secondary-foreground shadow">
                  {item.subtitle}
                </span>
              ) : null}

              <div className="aspect-[4/3] w-full overflow-hidden bg-neutral-100">
                <img
                  src={item.image}
                  alt={item.title}
                  className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
                  loading="lazy"
                />
              </div>
            </div>

            <div className="p-4">
              <div className="flex items-start justify-between gap-2">
                <h3 className="line-clamp-2 font-semibold">{item.title}</h3>
                <div className="shrink-0 rounded-md bg-primary/10 px-2 py-1 text-xs font-bold text-primary">
                  ${item.price.toFixed(2)}
                </div>
              </div>

              <div className="mt-2 flex items-center justify-between text-sm text-neutral-600">
                <div className="flex items-center gap-1">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    viewBox="0 0 20 20"
                    fill="currentColor"
                    className="h-4 w-4 text-amber-400"
                  >
                    <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.803 2.036a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118L10 13.347l-2.884 2.126c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L3.48 8.72c-.783-.57-.38-1.81.588-1.81H7.53a1 1 0 00.95-.69l1.07-3.292z" />
                  </svg>
                  <span>{item.rating.toFixed(1)}</span>
                </div>

                <button
                  className="rounded-md border px-3 py-1 text-sm font-semibold text-neutral-700 hover:border-primary hover:text-primary"
                  onClick={() => alert(`Added ${item.title} to cart`)}
                  aria-label={`Buy ${item.title}`}
                >
                  Buy
                </button>
              </div>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
