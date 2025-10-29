import { motion } from "framer-motion";
import { useRef } from "react";
import contactImage from '../assets/ch.webp';
import feastImg from "../assets/feast.webp";
import setupImg from "../assets/setup.webp"
import ContactFormAndMap from "../components/Contact/ContactFormAndMap";
import ContactMethods from "../components/Contact/ContactMethods";
import FAQSection from "../components/Contact/FAQSection";
import ImageWithFallback from "../components/ui/ImageWithFallback";

export function ContactPage() {
  const bookingRef = useRef(null);

  return (
    <div className="min-h-screen bg-white">
      {/* Hero Section */}
      <section className="relative py-16 lg:py-28 bg-gradient-to-br from-rose-900 via-red-700 to-black text-white overflow-hidden">
        {/* Background image + overlay */}
        <div className="absolute inset-0 pointer-events-none">
          <ImageWithFallback
            src={contactImage}
            alt="Restaurant ambience"
            className="w-full h-full object-cover opacity-90"
          />
          <div className="absolute inset-0 bg-black/60" />
        </div>

        {/* Warm decorative glows */}
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute -left-16 -top-16 w-64 h-64 bg-orange-500 rounded-full blur-3xl opacity-18" />
          <div className="absolute -right-24 bottom-8 w-80 h-80 bg-orange-700 rounded-full blur-3xl opacity-14" />
        </div>

        <div className="container mx-auto relative z-10 px-6">
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9 }}
            className="max-w-6xl mx-auto grid gap-8 lg:grid-cols-2 items-center"
          >
            {/* LEFT: text */}
            <div className="space-y-6">
              <div className="inline-flex items-center gap-3 bg-amber-50/10 border border-amber-300/20 rounded-full px-5 py-2 w-max">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-orange-300" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M12 2v6" />
                  <path strokeLinecap="round" strokeLinejoin="round" d="M5 11h14" />
                  <path strokeLinecap="round" strokeLinejoin="round" d="M7 21h10" />
                </svg>

                <span className="text-orange-100 font-medium text-sm">Get In Touch</span>
              </div>

              <h1 className="text-3xl sm:text-4xl lg:text-5xl leading-tight font-extrabold text-white">
                Contact
                <span className="block text-white mt-2 text-2xl font-semibold">SWIGO</span>
              </h1>

              <p className="text-lg text-amber-100/90 max-w-xl">
                For reservations, private dining, and events — we make every meal a celebration.
              </p>

              <p className="text-sm text-amber-100/80 max-w-xl">
                Our events & reservations team is ready to craft menus, design seating, and handle logistics so you can focus on the moment.
              </p>

              <div className="flex flex-wrap gap-3 items-center">
               
              </div>

              {/* Feature highlights */}
              <div className="mt-6 grid grid-cols-1 sm:grid-cols-3 gap-4 max-w-lg">
                <div className="flex items-start gap-3">
                  <div className="inline-flex h-10 w-10 items-center justify-center rounded-md bg-amber-100/20 text-amber-200">
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                      <path strokeLinecap="round" strokeLinejoin="round" d="M4 6h16M4 12h16M4 18h7" />
                    </svg>
                  </div>
                  <div>
                    <div className="text-sm font-semibold text-white">Tailored Menus</div>
                    <div className="text-xs text-amber-100/80">Custom for every event</div>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <div className="inline-flex h-10 w-10 items-center justify-center rounded-md bg-amber-100/20 text-amber-200">
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                      <path strokeLinecap="round" strokeLinejoin="round" d="M12 2l3 7h7l-5 4 2 7-7-4-7 4 2-7L2 9h7z" />
                    </svg>
                  </div>
                  <div>
                    <div className="text-sm font-semibold text-white">Expert Chefs</div>
                    <div className="text-xs text-amber-100/80">World-class culinary team</div>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <div className="inline-flex h-10 w-10 items-center justify-center rounded-md bg-amber-100/20 text-amber-200">
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                      <path strokeLinecap="round" strokeLinejoin="round" d="M3 8h18M3 12h18M3 16h18" />
                    </svg>
                  </div>
                  <div>
                    <div className="text-sm font-semibold text-white">Seamless Service</div>
                    <div className="text-xs text-amber-100/80">Flawless coordination</div>
                  </div>
                </div>
              </div>
            </div>

            {/* RIGHT: collage card */}
            <div className="relative flex justify-center lg:justify-end">
              <motion.div initial={{ opacity: 0, y: 12, scale: 0.98 }} animate={{ opacity: 1, y: 0, scale: 1 }} transition={{ duration: 0.8 }} className="w-full max-w-lg">
                <div className="relative rounded-3xl overflow-hidden shadow-2xl ring-1 ring-black/30 bg-white/5">
                  <div className="grid grid-cols-1 sm:grid-cols-2">
                  <div className="p-5 bg-white/6">
  <img
    src={feastImg}
    alt="Signature Feast"
    className="w-full h-44 object-cover rounded-lg shadow-sm"
  />
  <div className="mt-4">
    <h4 className="text-lg font-semibold">Signature Feast</h4>
    <p className="text-xs text-amber-100/80 mt-1">
      A curated multi-course menu for large parties.
    </p>
  </div>
</div>

<div className="p-5 bg-white/5">
  <img
    src={setupImg}
    alt="Elegant Setup"
    className="w-full h-44 object-cover rounded-lg shadow-sm"
  />
  <div className="mt-4">
    <h4 className="text-lg font-semibold">Elegant Setup</h4>
    <p className="text-xs text-amber-100/80 mt-1">
      Bespoke decor and lighting to match your vision.
    </p>
  </div>
</div>
                  </div>

                  <div className="absolute top-4 right-4 rounded-full bg-amber-300 px-3 py-1 text-xs font-semibold text-neutral-900 shadow">Event Planner</div>
                </div>
              </motion.div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Contact Methods */}
      <ContactMethods />

      {/* Contact Form & Map */}
      <div ref={bookingRef}>
        <ContactFormAndMap />
      </div>

      {/* FAQ Section */}
      <FAQSection />
    </div>
  );
}

export default ContactPage;
