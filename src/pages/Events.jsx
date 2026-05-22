// src/pages/Events.jsx
import { motion } from "framer-motion";
import { useRef } from "react";
import { useNavigate } from "react-router-dom";
import showVideo from "../assets/Hero/event.webm";
import storyVideo from "../assets/Hero/event2.webm";
import Booking from "../components/Booking";
import HERO_BG from "../assets/Hero/event.webp";
import weddingImg from "../assets/Hero/wedding.webp";
import corporateImg from "../assets/Hero/cbf.webp";
import birthdayImg from "../assets/Hero/bd.webp";
import privateDinnerImg from "../assets/Hero/pd.webp";
import festiveImg from "../assets/Hero/ff.webp";
import TS from "../assets/Hero/ts.webp";
import CM from "../assets/Hero/cm.webp";
import DD from "../assets/Hero/ddd.webp";
import Event1 from "../assets/Hero/event.webp";
import Event2 from "../assets/Hero/Event2.webp";
import Event3 from "../assets/Hero/Event3.webp";
import Event4 from "../assets/Hero/Event4.webp";
import Event5 from "../assets/Hero/Event5.webp";


const GALLERY = [
  { type: "image", src: TS, caption: "Table setup" },
  { type: "image", src: CM, caption: "Candid moments" },
  { type: "video", src: showVideo, caption: "Live event highlight" },
  { type: "image", src: DD, caption: "Decor details" },
  { type: "video", src: storyVideo, caption: "Guest reactions" },
];

const EVENT_IMAGES = [ Event1,Event2,Event3,Event4,Event5];


const CATEGORIES = [
  {
    title: "Weddings & Receptions",
    desc: "Elegant décor, curated menus, and warm hospitality for your big day.",
    img: weddingImg,
  },
  {
    title: "Corporate Meetings",
    desc: "Professional dining setups with customizable meal plans and seamless service.",
    img: corporateImg,
  },
  {
    title: "Birthday Parties",
    desc: "Fun, colorful, and flavor-packed celebrations for all ages.",
    img: birthdayImg,
  },
  {
    title: "Private Dinners",
    desc: "Intimate gatherings made memorable with Swigo’s signature dishes.",
    img: privateDinnerImg,
  },
  {
    title: "Festive Events",
    desc: "Themed menus and décor for Christmas, New Year, and cultural celebrations.",
    img: festiveImg,
  },
];

export default function Events() {
  const bookingRef = useRef(null);
  const navigate = useNavigate();

  function scrollToBooking() {
    bookingRef.current?.scrollIntoView({ behavior: "smooth", block: "center" });
  }

  return (
    <div className="bg-gradient-to-b from-orange-50 via-white to-red-50 text-neutral-800">
      {/* HERO */}
      <header className="relative h-[60vh] min-h-[380px] overflow-hidden">
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{
            backgroundImage: `linear-gradient(90deg, rgba(0,0,0,0.45), rgba(0,0,0,0.1)), url('${HERO_BG}')`,
          }}
        />
        <div className="relative z-10 container mx-auto px-6 h-full flex items-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="max-w-3xl text-white"
          >
          <p className="inline-block rounded-full bg-gradient-to-r from-orange-500/90 to-red-500/90 px-3 py-1 text-sm font-medium text-white backdrop-blur-sm shadow-lg">
  Events & Catering
</p>

            <h1 className="mt-6 text-4xl font-extrabold tracking-tight sm:text-5xl">
              Celebrate with Swigo
            </h1>
            <p className="mt-4 text-lg text-white/90 max-w-xl">
              From weddings to birthdays — we make every moment deliciously
              unforgettable. Our team handles everything from menu design to
              flawless service.
            </p>
            <div className="mt-6 flex gap-3">
              <button
                onClick={scrollToBooking}
                className="rounded-md bg-gradient-to-r from-orange-500 to-red-500 px-5 py-3 text-sm font-semibold text-white shadow-lg hover:opacity-90 transition"
              >
                Book Your Event
              </button>
              <button
                type="button"
                onClick={() => navigate("/contact")}
                className="rounded-md border border-white/30 px-5 py-3 text-sm font-medium text-white hover:bg-white/10 transition"
              >
                Contact Us
              </button>
            </div>
          </motion.div>
        </div>
      </header>

      <main className="container mx-auto px-6 py-12">
        {/* INTRODUCTION */}
        <section className="mb-12 bg-white/90 rounded-2xl p-8 shadow-sm">
          <div className="grid gap-8 lg:grid-cols-2 items-center">
            <div>
              <motion.h2
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className="text-3xl font-semibold text-orange-700"
              >
                Your Moments, Our Expertise
              </motion.h2>
              <motion.p
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className="mt-4 text-neutral-600"
              >
                At Swigo, we bring flavor, style, and heart to every celebration.
                Whether you’re hosting a cozy dinner, a business meeting, or a
                grand wedding, our team crafts a flawless experience with
                customized menus and exceptional service.
              </motion.p>
            </div>

            <motion.div
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="grid gap-3 grid-cols-2 sm:grid-cols-3"
            >
             {EVENT_IMAGES.map((img, i) => (
  <img
    key={i}
    src={img}
    alt={`event-${i + 1}`}
    className="h-28 w-full rounded-lg object-cover shadow-sm"
  />
))}

            </motion.div>
          </div>
        </section>

        {/* EVENT CATEGORIES */}
        <section className="mb-12">
          <h3 className="text-2xl font-semibold text-red-600">Event Categories</h3>
          <p className="mt-2 text-neutral-600">
            Choose the type of event and we’ll tailor everything to your needs.
          </p>

          <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {CATEGORIES.map((c) => (
              <motion.article
                key={c.title}
                initial={{ opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5 }}
                className="group rounded-2xl overflow-hidden border bg-white shadow-md hover:shadow-lg transition"
              >
                <div className="h-40 w-full overflow-hidden">
                  <img
                    src={c.img}
                    alt={c.title}
                    className="h-full w-full object-cover transition-transform group-hover:scale-105"
                  />
                </div>
                <div className="p-4">
                  <h4 className="font-semibold text-orange-700">{c.title}</h4>
                  <p className="mt-2 text-sm text-neutral-600">{c.desc}</p>
                </div>
              </motion.article>
            ))}
          </div>
        </section>

        {/* GALLERY */}
        <section className="mb-12">
          <h3 className="text-2xl font-semibold text-red-600">Event Highlights</h3>
          <p className="mt-2 text-neutral-600">
            Moments from real events we’ve hosted.
          </p>

          <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {GALLERY.map((g, i) => (
              <motion.figure
                key={i}
                initial={{ opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className="overflow-hidden rounded-lg"
              >
                {g.type === "video" ? (
                  <video
                    className="h-48 w-full object-cover"
                    src={g.src}
                    controls
                    muted
                    playsInline
                  />
                ) : (
                  <img
                    src={g.src}
                    alt={g.caption || `event-${i}`}
                    className="h-48 w-full object-cover"
                  />
                )}
                <figcaption className="mt-2 text-sm text-neutral-600 p-2">
                  {g.caption || `Media ${i + 1}`}
                </figcaption>
              </motion.figure>
            ))}
          </div>
        </section>

        {/* WHY CHOOSE */}
        <section className="mb-12">
          <h3 className="text-2xl font-semibold text-orange-700">
            Why Host with Swigo?
          </h3>
          <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {[
              ["Tailored Menus", "Designed to match your taste and occasion."],
              ["Elegant Venues", "Beautiful setups for any celebration size."],
              ["Expert Coordination", "We handle logistics so you can enjoy."],
              ["Experienced Chefs", "Crafting memorable culinary moments."],
              ["Quality Service", "Every detail handled with care."],
            ].map(([title, desc], i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className="rounded-lg border bg-white p-4 shadow-sm"
              >
                <h4 className="font-semibold text-red-600">{title}</h4>
                <p className="mt-2 text-sm text-neutral-600">{desc}</p>
              </motion.div>
            ))}
          </div>
        </section>

        {/* BOOKING SECTION */}
        <Booking ref={bookingRef} />

        {/* FOOTER CTA */}
        <section className="mt-8 rounded-2xl bg-gradient-to-r from-orange-500 to-red-500 p-8 text-white shadow-md">
          <div className="flex flex-col items-center text-center gap-4">
            <h3 className="text-2xl font-semibold">
              Every celebration deserves great food — let Swigo make yours
              extraordinary.
            </h3>
            <p className="max-w-2xl">
              Contact our events team or visit our contact page to discuss your
              requirements and check availability.
            </p>
            <div className="mt-4 flex gap-3">
              <button
                type="button"
                onClick={() => navigate("/contact")}
                className="rounded-md bg-white px-5 py-3 text-sm font-semibold text-red-600 hover:bg-white/90 transition"
              >
                Get in Touch
              </button>
              <button
                onClick={() =>
                  bookingRef.current?.scrollIntoView({ behavior: "smooth" })
                }
                className="rounded-md border border-white/40 px-5 py-3 text-sm hover:bg-white/10 transition"
              >
                Reserve Now
              </button>
            </div>
            <div className="mt-4 text-sm opacity-90">
              123 Flavor Street, Food City · +94 (55) 123-4567
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}
