import emailjs from "@emailjs/browser";
import { Send } from "lucide-react";
import { useRef, useState } from "react";
import { Button } from "../ui/button";
import { Input } from "../ui/input";
import Textarea from "../ui/textarea";

const ContactForm = () => {
  const formRef = useRef();
  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    email: "",
    phone: "",
    message: "",
  });
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const { firstName, lastName, email, message } = formData;

    if (!firstName || !lastName || !email || !message) {
      alert("Please fill in all required fields marked with *.");
      return;
    }

    setLoading(true);

    try {
      await emailjs.sendForm(
        "service_aooqiya",
        "template_n0dge5g",
        formRef.current,
        "3kokuht1HAiAvmqtL"
      );
      alert("Message sent successfully!");
      setFormData({
        firstName: "",
        lastName: "",
        email: "",
        phone: "",
        message: "",
      });
    } catch (err) {
      console.error("EmailJS error:", err);
      alert("Failed to send message. Please try again later.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="bg-gradient-to-b from-orange-50 to-red-50 p-10 rounded-3xl shadow-2xl border border-orange-100">
      <h3 className="text-3xl font-extrabold text-gray-900 mb-8 text-center">
        Send Us a Message
      </h3>
      <form ref={formRef} onSubmit={handleSubmit} className="space-y-6">
        {/* Name Fields */}
        <div className="grid md:grid-cols-2 gap-6">
          <div>
            <label className="block text-gray-800 font-semibold mb-2">
              First Name *
            </label>
            <Input
              name="firstName"
              value={formData.firstName}
              onChange={handleChange}
              placeholder="Enter your first name"
              className="w-full p-4 rounded-xl border border-orange-200 focus:ring-2 focus:ring-orange-400 focus:border-orange-400 transition-all bg-white/70"
            />
          </div>
          <div>
            <label className="block text-gray-800 font-semibold mb-2">
              Last Name *
            </label>
            <Input
              name="lastName"
              value={formData.lastName}
              onChange={handleChange}
              placeholder="Enter your last name"
              className="w-full p-4 rounded-xl border border-orange-200 focus:ring-2 focus:ring-orange-400 focus:border-orange-400 transition-all bg-white/70"
            />
          </div>
        </div>

        {/* Email */}
        <div>
          <label className="block text-gray-800 font-semibold mb-2">
            Email Address *
          </label>
          <Input
            type="email"
            name="email"
            value={formData.email}
            onChange={handleChange}
            placeholder="Enter your email address"
            className="w-full p-4 rounded-xl border border-orange-200 focus:ring-2 focus:ring-orange-400 focus:border-orange-400 transition-all bg-white/70"
          />
        </div>

        {/* Phone */}
        <div>
          <label className="block text-gray-800 font-semibold mb-2">
            Phone Number
          </label>
          <Input
            type="tel"
            name="phone"
            value={formData.phone}
            onChange={handleChange}
            placeholder="Enter your phone number"
            className="w-full p-4 rounded-xl border border-orange-200 focus:ring-2 focus:ring-orange-400 focus:border-orange-400 transition-all bg-white/70"
          />
        </div>

        {/* Message */}
        <div>
          <label className="block text-gray-800 font-semibold mb-2">
            How can we help you? *
          </label>
          <Textarea
            name="message"
            value={formData.message}
            onChange={handleChange}
            placeholder="Tell us about your inquiry..."
            rows={6}
            className="w-full p-4 rounded-xl border border-orange-200 focus:ring-2 focus:ring-orange-400 focus:border-orange-400 transition-all bg-white/70 resize-none"
          />
        </div>

        {/* Button */}
        <Button
          type="submit"
          disabled={loading}
          className="w-full bg-gradient-to-r from-orange-500 to-red-500 hover:from-orange-600 hover:to-red-600 text-white font-semibold py-4 text-base rounded-xl shadow-lg transition-all duration-300 hover:scale-105"
        >
          <Send className="w-5 h-5 mr-2" />
          {loading ? "Sending..." : "Send Message"}
        </Button>
      </form>
    </div>
  );
};

export default ContactForm;
