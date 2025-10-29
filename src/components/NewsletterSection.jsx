import { motion } from "framer-motion";
import { ArrowRight, Sparkles, Mail, Handshake } from 'lucide-react';
import { useState } from 'react';


export default function CallToAction() {
  const [email, setEmail] = useState("");
  const [loading, setLoading] = useState(false);
  const [status, setStatus] = useState(null);

  const handleSubscribe = () => {
    setLoading(true);
    // Simulate subscription API call
    setTimeout(() => {
      setLoading(false);
      setStatus("success"); // or "error" for failure
      setEmail("");
    }, 1500);
  };

  return (
    <section className="relative py-32 px-6 overflow-hidden">
      {/* Gradient Background */}
      <div className="absolute inset-0 bg-gradient-to-br from-[#c9b8d3] via-[#d4a5a5] to-[#f5e6e8]" />

      {/* Animated Background Elements */}
      <div className="absolute inset-0">
        {[...Array(20)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute w-2 h-2 bg-white rounded-full"
            style={{ left: `${Math.random() * 100}%`, top: `${Math.random() * 100}%` }}
            animate={{ y: [0, -30, 0], opacity: [0.2, 0.8, 0.2] }}
            transition={{ duration: 3 + Math.random() * 2, repeat: Infinity, delay: Math.random() * 2 }}
          />
        ))}
      </div>

      <div className="relative z-10 max-w-4xl mx-auto text-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          {/* Badge */}
          <motion.div
            initial={{ opacity: 0, scale: 0 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2, type: 'spring' }}
            className="inline-flex items-center gap-2 px-6 py-2 bg-white/20 backdrop-blur-md rounded-full border border-white/30 mb-8"
          >
            <Handshake className="w-5 h-5 text-white" />
            <span className="text-white">Join Our Community</span>
          </motion.div>

          {/* Heading */}
          <motion.h2
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.3, duration: 0.6 }}
            className="font-['Playfair_Display'] text-5xl md:text-7xl text-white mb-6 leading-tight"
          >
            Ready to Feel Voluré?
          </motion.h2>

          {/* Subtext */}
          <motion.p
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.4, duration: 0.6 }}
            className="text-xl md:text-2xl text-white/90 mb-12 max-w-2xl mx-auto font-light"
          >
            Begin your journey to radiant beauty and timeless elegance today
          </motion.p>

          {/* Newsletter / Email Subscription */}
          <motion.div
  className="max-w-md mx-auto mb-12"
  initial={{ opacity: 1, y: 20 }}
  whileInView={{ opacity: 1, y: 0 }}
  transition={{ duration: 0.8, delay: 0.2 }}
  viewport={{ once: true }}
>
  <p className="text-lg text-white/90 mb-6 max-w-2xl mx-auto">
    Subscribe to our updates and get beauty tips, special offers, and exclusive events — straight from Voluré.
  </p>

  <div className="flex flex-col sm:flex-row gap-4">
    <div className="relative flex-1">
      <Mail className="absolute left-3 top-1/2 transform -translate-y-1/2 text-pink-300 h-5 w-5" />
      <input
        placeholder="Enter your email to stay connected"
        className="pl-12 bg-white/10 border-white/20 text-white placeholder:text-gray-400 rounded-full py-6 focus:bg-white/20 focus:border-pink-300 transition-all duration-300 w-full"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        type="email"
        name="user_email"
        required
      />
    </div>
    <button
      className="bg-pink-300 hover:bg-pink-400 text-black font-semibold px-8 py-6 rounded-full transition-all duration-300 hover:scale-105"
      onClick={handleSubscribe}
      disabled={loading}
    >
      <span className="flex items-center gap-2">
        {loading ? "Subscribing..." : "Join Now"}
        <Sparkles className="w-4 h-4 text-white" />
      </span>
    </button>
  </div>

  {status === "success" && (
    <p className="mt-4 text-green-400">
      Thanks for joining! Stay tuned for exclusive beauty updates ✨
    </p>
  )}
  {status === "error" && (
    <p className="mt-4 text-red-400">
      Oops! Something went wrong. Please try again later.
    </p>
  )}

  <div className="flex items-center justify-center gap-8 mt-6 text-sm text-white/80">
    <div className="flex items-center gap-2">
      <div className="w-2 h-2 bg-pink-300 rounded-full"></div>
      <span>10,000+ beauty enthusiasts subscribed</span>
    </div>
    <div className="flex items-center gap-2">
      <div className="w-2 h-2 bg-pink-300 rounded-full"></div>
      <span>Stay updated — no spam, only luxury tips & offers</span>
    </div>
  </div>
</motion.div>


          {/* Buttons */}
          {/* <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.5, duration: 0.6 }}
            className="flex flex-col sm:flex-row gap-4 justify-center"
          >
            <button className="flex items-center justify-center px-5 py-3 bg-white text-black rounded-full shadow-2xl hover:bg-white/90 hover:shadow-3xl transition-all duration-300 group font-semibold text-lg">
              Join the Movement
              <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </button>
            <button className="px-5 py-5 border-2 border-white text-white bg-transparent rounded-full shadow-2xl hover:bg-white hover:text-black transition-all duration-300 font-semibold text-lg">
              Book Now
            </button>
          </motion.div> */}

          {/* Trust Indicators */}
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.7, duration: 0.6 }}
            className="mt-16 flex flex-wrap justify-center gap-12 text-white/80"
          >
            <div className="text-center">
              <p className="font-['Playfair_Display'] text-4xl mb-1">10K+</p>
              <p className="text-sm">Happy Clients</p>
            </div>
            <div className="text-center">
              <p className="font-['Playfair_Display'] text-4xl mb-1">50+</p>
              <p className="text-sm">Premium Products</p>
            </div>
            <div className="text-center">
              <p className="font-['Playfair_Display'] text-4xl mb-1">15+</p>
              <p className="text-sm">Luxury Locations</p>
            </div>
          </motion.div>
        </motion.div>
      </div>

      {/* Bottom Shine Effect */}
      <motion.div
        initial={{ scaleX: 0 }}
        whileInView={{ scaleX: 1 }}
        viewport={{ once: true }}
        transition={{ delay: 0.9, duration: 1.5 }}
        className="absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r from-transparent via-white to-transparent"
      />
    </section>
  );
}
