<<<<<<< HEAD
import { useState } from "react";
import { motion } from "framer-motion";
import { Mail, Phone, MapPin, Send, Sparkles } from "lucide-react";

export default function ContactPage() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    message: ""
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    alert("Message sent successfully 💌");
  };

  return (
    <div className="min-h-screen pt-32 pb-24 px-6 bg-gradient-to-b from-[#fdf7f8] via-white to-[#faf8f7]">

      <div className="max-w-7xl mx-auto">

        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-20"
        >
          <div className="inline-flex items-center gap-2 px-6 py-2 bg-white rounded-full border border-[#d4a5a5]/20 mb-6">
            <Sparkles className="w-4 h-4 text-[#d4a5a5]" />
            <span className="text-sm text-[#d4a5a5]">Get In Touch</span>
          </div>

          <h1 className="font-['Playfair_Display'] text-5xl md:text-7xl mb-4">
            Contact Valoure
          </h1>

          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            We’re here to help you with beauty consultations, services, or product inquiries.
          </p>
        </motion.div>

        {/* Main Section */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">

          {/* Contact Form */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            className="bg-white rounded-3xl p-8 shadow-xl"
          >
            <h2 className="font-['Playfair_Display'] text-3xl mb-6">
              Send Us a Message
            </h2>

            <form onSubmit={handleSubmit} className="space-y-6">

              <input
                type="text"
                placeholder="Your Name"
                className="w-full p-4 rounded-2xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-[#d4a5a5]"
                value={form.name}
                onChange={(e) => setForm({...form, name: e.target.value})}
                required
              />

              <input
                type="email"
                placeholder="Your Email"
                className="w-full p-4 rounded-2xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-[#d4a5a5]"
                value={form.email}
                onChange={(e) => setForm({...form, email: e.target.value})}
                required
              />

              <textarea
                rows="5"
                placeholder="Your Message"
                className="w-full p-4 rounded-2xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-[#d4a5a5]"
                value={form.message}
                onChange={(e) => setForm({...form, message: e.target.value})}
                required
              />

              <button
                type="submit"
                className="w-full bg-[#d4a5a5] hover:bg-[#c19595] text-white py-4 rounded-full shadow-lg flex items-center justify-center gap-2"
              >
                Send Message <Send className="w-4 h-4" />
              </button>
            </form>
          </motion.div>

          {/* Contact Info */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            className="space-y-6"
          >

            {/* Address */}
            <div className="bg-white rounded-3xl p-6 shadow-md flex items-center gap-4">
              <MapPin className="w-8 h-8 text-[#d4a5a5]" />
              <div>
                <h3 className="text-lg">Our Location</h3>
                <p className="text-gray-600">Colombo, Sri Lanka</p>
              </div>
            </div>

            {/* Phone */}
            <div className="bg-white rounded-3xl p-6 shadow-md flex items-center gap-4">
              <Phone className="w-8 h-8 text-[#d4a5a5]" />
              <div>
                <h3 className="text-lg">Call Us</h3>
                <p className="text-gray-600">+94 77 123 4567</p>
              </div>
            </div>

            {/* Email */}
            <div className="bg-white rounded-3xl p-6 shadow-md flex items-center gap-4">
              <Mail className="w-8 h-8 text-[#d4a5a5]" />
              <div>
                <h3 className="text-lg">Email</h3>
                <p className="text-gray-600">support@valoure.com</p>
              </div>
            </div>

            {/* Extra CTA */}
            <div className="bg-gradient-to-br from-[#f5e6e8] to-[#faf8f7] rounded-3xl p-8 text-center">
              <h3 className="text-2xl font-['Playfair_Display'] mb-3">
                Need Beauty Advice?
              </h3>
              <p className="text-gray-600 mb-4">
                Book a consultation with our experts today.
              </p>
              <button className="bg-[#d4a5a5] text-white px-6 py-3 rounded-full">
                Book Consultation
              </button>
            </div>

          </motion.div>
        </div>

      </div>
    </div>
  );
}
=======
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
>>>>>>> a69a8d52ec3859a667f2e97e54c066d318036fea
