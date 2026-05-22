import React from "react";

export default function AboutUs({
  image = "https://images.unsplash.com/photo-1504674900247-0877df9cc836?q=80&w=1470&auto=format&fit=crop",
  onViewMore,
}) {
  return (
    <section className="relative overflow-hidden py-12">
      <div className="container mx-auto">
        <div className="relative overflow-hidden rounded-lg shadow-lg">
          <div className="absolute inset-0 z-0">
            <img
              src={image}
              alt="Grand restaurant"
              className="h-full w-full object-cover opacity-80"
            />
            <div className="absolute inset-0 bg-black/35" />
          </div>

          <div className="relative z-10 px-6 py-16 text-center text-white sm:px-12 md:py-24">
  <span
        style={{
          fontFamily: "'Great Vibes', cursive",
          fontSize: "3.25rem",
          lineHeight: 1,
          color: "#eb3e38ff",
          transform: "translateY(2px)",
          textShadow: "0 1px 0 rgba(0,0,0,0.06)",
          letterSpacing: "0.5px",
        }}
        className="select-none"
      >
        Know
      </span>


            <h2 className="mx-auto max-w-3xl font-display text-3xl font-extrabold leading-tight sm:text-4xl md:text-5xl">
              About Us
            </h2>
            <p className="mx-auto mt-6 max-w-3xl text-sm text-white/90 md:text-base">
        <span>  Swigo is where taste meets comfort. </span><br></br>
          Every dish is made with fresh ingredients and bold flavors that bring joy to every bite.
          From quick snacks to hearty meals, we serve delicious moments crafted to satisfy every craving.
            </p>

            <div className="mt-8 flex items-center justify-center gap-4">
              <button
                onClick={onViewMore}
                className="rounded-full bg-primary px-6 py-3 text-sm font-semibold text-white shadow-sm hover:brightness-95"
              >
                View More
              </button>
            </div>

          
          </div>
        </div>
      </div>
    </section>
  );
}
