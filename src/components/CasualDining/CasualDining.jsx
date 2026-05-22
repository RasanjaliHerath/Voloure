import { useEffect, useRef, useState } from "react";
import sfnImg from "../../assets/sfn.webp";
import ComboOffers from "./ComboOffers";
import CustomerFavorites from "./CustomerFavorites";
import SignatureDishes from "./SignatureDishes";

function useTilt() {
  const ref = useRef(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    function handleMove(e) {
      const rect = el.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      const cx = rect.width / 2;
      const cy = rect.height / 2;
      const dx = (x - cx) / cx;
      const dy = (y - cy) / cy;
      el.style.transform = `rotateX(${-dy * 6}deg) rotateY(${dx * 6}deg) translateZ(0)`;
    }

    function handleLeave() {
      el.style.transform = "rotateX(0deg) rotateY(0deg)";
    }

    el.addEventListener("mousemove", handleMove);
    el.addEventListener("mouseleave", handleLeave);

    return () => {
      el.removeEventListener("mousemove", handleMove);
      el.removeEventListener("mouseleave", handleLeave);
    };
  }, []);
  return ref;
}

export default function CasualDining() {
  const [heroItems, setHeroItems] = useState([]);
  const [heroIndex, setHeroIndex] = useState(0);
  const [countdown, setCountdown] = useState(5400);
  const tiltRef = useTilt();
  const phoneNumber = "94771234567";

  // Fetch casual dining items from backend
  useEffect(() => {
    async function fetchHeroItems() {
      try {
        const res = await fetch(
          "http://localhost/swigo/casualdining.php?section=casualDining"
        );
        const data = await res.json();
        if (data.items) {
          setHeroItems(data.items);
        } else {
          console.error("Invalid data format", data);
        }
      } catch (err) {
        console.error("Error fetching casual dining items:", err);
      }
    }
    fetchHeroItems();
  }, []);

  // Auto-rotate carousel every 6s
  useEffect(() => {
    if (!heroItems.length) return;
    const id = setInterval(() => setHeroIndex((i) => (i + 1) % heroItems.length), 6000);
    return () => clearInterval(id);
  }, [heroItems]);

  useEffect(() => {
    const t = setInterval(() => setCountdown((c) => (c > 0 ? c - 1 : 0)), 1000);
    return () => clearInterval(t);
  }, []);

  function formatTime(sec) {
    const h = Math.floor(sec / 3600);
    const m = Math.floor((sec % 3600) / 60);
    const s = sec % 60;
    return `${String(h).padStart(2, "0")}:${String(m).padStart(2, "0")}:${String(s).padStart(2, "0")}`;
  }

  const orderMessage = `Hi, I want to place an order from Swigo.`;
  const orderLink = `https://wa.me/${phoneNumber}?text=${encodeURIComponent(orderMessage)}`;

  return (
    <div className="bg-background text-foreground">
      <section className="relative overflow-hidden bg-gradient-to-b from-amber-50 to-background">
        <style>{`
          @keyframes float {
            0%, 100% { transform: translateY(0px); }
            50% { transform: translateY(-10px); }
          }
          .animate-float { animation: float 3s ease-in-out infinite; }
        `}</style>

        <div className="container grid md:grid-cols-2 items-center gap-8 py-16">
          <div className="mx-auto w-full max-w-xl">
            <div className="inline-flex items-center gap-3 rounded-full bg-primary/10 px-3 py-1 text-sm font-semibold text-primary">Casual Dining 🔥</div>
            <h1 className="mt-6 max-w-2xl text-4xl font-extrabold leading-tight md:text-5xl bg-gradient-to-r from-orange-500 to-red-500 bg-clip-text text-transparent">Comfort Food, Elevated</h1>
            <p className="mt-4 text-muted-foreground max-w-xl">Relaxed dining with refined flavors — ideal for family dinners and date nights.</p>

            <div className="mt-6 flex flex-wrap gap-3">
              <a href={orderLink} target="_blank" rel="noopener noreferrer" className="rounded-full bg-primary px-6 py-3 text-sm font-semibold text-foreground shadow hover:brightness-95">Order Now</a>
              <a href="#signature" className="rounded-full border px-6 py-3 text-sm font-semibold hover:border-primary hover:text-primary">View Menu</a>
            </div>

            <div className="mt-8 flex gap-4">
              <div className="inline-flex items-center gap-3 rounded-lg bg-card p-3 shadow">
                <div className="text-2xl">🍽️</div>
                <div>
                  <div className="text-xs text-neutral-500">Table Service</div>
                  <div className="font-medium">Comfort & Care</div>
                </div>
              </div>
              <div className="inline-flex items-center gap-3 rounded-lg bg-card p-3 shadow">
                <div className="text-2xl">🧂</div>
                <div>
                  <div className="text-xs text-neutral-500">Seasonal Menus</div>
                  <div className="font-medium">Fresh ingredients</div>
                </div>
              </div>
              <div className="inline-flex items-center gap-3 rounded-lg bg-card p-3 shadow">
                <div className="text-2xl">🔥</div>
                {/* <div>
                  <div className="text-xs text-neutral-500">Specials end in</div>
                  <div className="font-medium">{formatTime(countdown)}</div>
                </div> */}
              </div>
            </div>
          </div>

          <div className="relative">
            <div ref={tiltRef} className="relative mx-auto w-[360px] transform-gpu transition-transform duration-300">
              <div className="absolute -left-10 -top-10 h-40 w-40 rounded-full bg-amber-300/30 blur-3xl animate-blob" />
              <div className="absolute -right-10 -bottom-10 h-36 w-36 rounded-full bg-red-300/30 blur-3xl animate-blob animation-delay-2000" />

              <div className="relative rounded-3xl bg-card p-4 shadow-2xl">
  {/* Offer label */}
  {heroItems[heroIndex]?.offerLabel && (
    <span className="absolute left-3 top-3 z-10 rounded-full bg-orange-600 px-3 py-1 text-xs font-semibold text-white shadow">
      {heroItems[heroIndex].offerLabel}
    </span>
  )}

  <div className="aspect-[4/3] w-[320px] overflow-hidden rounded-2xl border">
    <img 
      src={heroItems[heroIndex]?.image ? `http://localhost/swigo/${heroItems[heroIndex].image}` : sfnImg} 
      alt={heroItems[heroIndex]?.title || "Swigo item"} 
      className="h-full w-full object-cover" 
    />
  </div>
  <div className="mt-3 flex items-center justify-between">
    <div>
      <div className="font-semibold">{heroItems[heroIndex]?.title || "Classic Swigo Burger"}</div>
      {heroItems[heroIndex]?.description && (
        <div className="text-sm text-muted-foreground">{heroItems[heroIndex].description}</div>
      )}
    </div>
    {heroItems[heroIndex]?.price && (
      <div className="text-lg font-bold text-primary">Rs.{heroItems[heroIndex].price}</div>
    )}
  </div>
</div>


              <div className="pointer-events-none absolute left-1/2 top-[-20px] -translate-x-1/2">
                <div className="mx-auto h-16 w-16 animate-float rounded-full bg-card/70 p-2 shadow-lg">
                  <img src={sfnImg} alt="floating plate" className="h-full w-full object-contain" />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Signature Dishes */}
      <SignatureDishes />

      {/* Combos */}
      <ComboOffers />

      {/* Customer Favorites */}
      <CustomerFavorites />

      <section className="container py-20 text-center">
        <h2 className="text-4xl font-extrabold">Comfort food, great company — book your table or order online 🍽️</h2>
        <div className="mt-6 flex items-center justify-center gap-4">
          <button onClick={() => alert('Order Now')} className="rounded-full bg-primary px-8 py-4 text-lg font-semibold text-foreground shadow-lg">Order Now</button>
          <a href="#signature" className="rounded-full border px-6 py-3 font-semibold hover:border-primary hover:text-primary">View Menu</a>
        </div>
      </section>

      <div className="h-24" />
    </div>
  );
}
