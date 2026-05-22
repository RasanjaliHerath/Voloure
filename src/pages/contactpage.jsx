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