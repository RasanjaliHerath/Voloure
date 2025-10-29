import React, { useState, forwardRef } from "react";
import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import emailjs from "emailjs-com";

const Booking = forwardRef((props, ref) => {
  const [form, setForm] = useState({
    name: "",
    email: "",
    date: "",
    attendees: "",
    notes: "",
  });
  const [submitted, setSubmitted] = useState(false);

  function handleChange(e) {
    const { name, value } = e.target;
    setForm((f) => ({ ...f, [name]: value }));
  }

  function handleSubmit(e) {
    e.preventDefault();

    emailjs
      .send(
        "service_bav6owx",     // Service ID
        "template_ng4b58h",    // Template ID
        form,                   // Form data
        "3kokuht1HAiAvmqtL"     // Public key
      )
      .then((response) => {
        console.log("Email sent successfully!", response.status, response.text);
        setSubmitted(true);
        setForm({ name: "", email: "", date: "", attendees: "", notes: "" });
        setTimeout(() => setSubmitted(false), 3000);
      })
      .catch((err) => {
        console.error("Email sending failed:", err);
        alert("Something went wrong. Please try again.");
      });
  }

  const gradientStyle = {
    background: "linear-gradient(to right, #f97316, #ef4444)",
    WebkitBackgroundClip: "text",
    WebkitTextFillColor: "transparent",
  };

  const buttonGradient = {
    background: "linear-gradient(to right, #f97316, #ef4444)",
  };

  return (
    <section
      ref={ref}
      id="booking"
      className="mb-12 rounded-2xl border border-transparent bg-gradient-to-br from-white/80 to-amber-50 p-1 shadow-xl"
    >
      <div className="rounded-2xl bg-card p-8">
        <div className="grid gap-8 lg:grid-cols-2 items-start">
          {/* Left Column */}
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h3
              className="font-semibold"
              style={{
                ...gradientStyle,
                fontSize: "2.75rem",
                lineHeight: 1.2,
              }}
            >
              Book Your Event with Swigo
            </h3>

            <p className="mt-3 text-muted-foreground">
              Ready to make your celebration unforgettable? Tell us your
              occasion, and our team will handle every detail — from menu design
              to decoration.
            </p>

            <div className="mt-6 rounded-lg bg-gradient-to-r from-rose-50 to-white p-4 shadow-sm border">
              <p className="font-medium text-sm">Or contact us directly:</p>
              <p className="mt-2 text-sm text-muted-foreground">
                +94 (555) 123-4567 · hello@swigo.example
              </p>

              <ul className="mt-4 space-y-3">
                <li className="flex items-start gap-3">
                  <span className="mt-1 inline-flex h-3 w-3 rounded-full bg-amber-500" />
                  <div>
                    <p className="font-semibold text-sm">Tailored Menus</p>
                    <p className="text-xs text-muted-foreground">
                      Custom dishes to match your theme and guests.
                    </p>
                  </div>
                </li>
                <li className="flex items-start gap-3">
                  <span className="mt-1 inline-flex h-3 w-3 rounded-full bg-amber-500" />
                  <div>
                    <p className="font-semibold text-sm">Expert Coordination</p>
                    <p className="text-xs text-muted-foreground">
                      We handle logistics so you can enjoy the moment.
                    </p>
                  </div>
                </li>
              </ul>

              <div className="mt-6 flex gap-3">
                <Link
                  to="/contact"
                  className="inline-flex items-center gap-2 rounded-md px-4 py-2 text-sm font-semibold text-white shadow hover:brightness-95 transition"
                  style={buttonGradient}
                >
                  Contact Events Team
                </Link>
              </div>
            </div>
          </motion.div>

          {/* Right Form Column */}
          <motion.form
            onSubmit={handleSubmit}
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.08 }}
            className="space-y-4 rounded-xl border bg-gradient-to-t from-white/60 to-white/40 p-6 shadow-lg"
          >
            <div className="grid gap-4 sm:grid-cols-2">
              <label className="flex flex-col">
                <span className="mb-1 text-sm font-medium">Your name</span>
                <input
                  name="name"
                  value={form.name}
                  onChange={handleChange}
                  required
                  placeholder="Hepsiba Perera"
                  className="rounded-md border bg-input px-3 py-2 text-sm focus:ring-2 focus:ring-amber-300"
                />
              </label>

              <label className="flex flex-col">
                <span className="mb-1 text-sm font-medium">Email</span>
                <input
                  name="email"
                  value={form.email}
                  onChange={handleChange}
                  type="email"
                  required
                  placeholder="you@domain.com"
                  className="rounded-md border bg-input px-3 py-2 text-sm focus:ring-2 focus:ring-amber-300"
                />
              </label>
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              <label className="flex flex-col">
                <span className="mb-1 text-sm font-medium">Event date</span>
                <input
                  name="date"
                  value={form.date}
                  onChange={handleChange}
                  type="date"
                  className="rounded-md border bg-input px-3 py-2 text-sm focus:ring-2 focus:ring-amber-300"
                />
              </label>

              <label className="flex flex-col">
                <span className="mb-1 text-sm font-medium"># of attendees</span>
                <input
                  name="attendees"
                  value={form.attendees}
                  onChange={handleChange}
                  placeholder="e.g. 50"
                  className="rounded-md border bg-input px-3 py-2 text-sm focus:ring-2 focus:ring-amber-300"
                />
              </label>
            </div>

            <label className="flex flex-col">
              <span className="mb-1 text-sm font-medium">
                Event details / message
              </span>
              <textarea
                name="notes"
                value={form.notes}
                onChange={handleChange}
                rows={4}
                placeholder="Tell us about your vision, dietary needs, timings..."
                className="rounded-md border bg-input px-3 py-2 text-sm focus:ring-2 focus:ring-amber-300"
              />
            </label>

            <div className="flex items-center justify-between gap-4">
              <div className="flex items-center gap-3">
                <div className="rounded-md p-3 shadow-sm" style={buttonGradient}>
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    className="h-6 w-6"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="#fff"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth="2"
                      d="M3 10h4l3 8 4-16 3 8h4"
                    />
                  </svg>
                </div>
                <div>
                  <p className="text-sm font-medium">Trusted catering</p>
                  <p className="text-xs text-muted-foreground">
                    Beautiful setups & reliable service
                  </p>
                </div>
              </div>

              <button
                type="submit"
                className="ml-auto rounded-md px-5 py-3 text-sm font-semibold text-neutral-900 shadow hover:scale-[1.01] transition-transform"
                style={buttonGradient}
              >
                {submitted ? "Request Sent" : "Reserve Your Event"}
              </button>
            </div>

            {submitted && (
              <motion.div
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                className="mt-2 rounded-md bg-emerald-50 border border-emerald-200 px-4 py-2 text-sm text-emerald-700"
              >
                Thanks — your request has been received. We’ll contact you shortly.
              </motion.div>
            )}
          </motion.form>
        </div>
      </div>
    </section>
  );
});

export default Booking;
