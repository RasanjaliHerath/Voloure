import { motion } from 'framer-motion';
import { MapPin, Phone, Mail, Clock, Send, Instagram, Facebook, Twitter } from 'lucide-react';

const locations = [
  {
    city: 'Beverly Hills',
    address: '123 Rodeo Drive, Beverly Hills, CA 90210',
    phone: '+1 (310) 555-0100',
    hours: 'Mon-Sat: 9am-8pm, Sun: 10am-6pm'
  },
  {
    city: 'New York',
    address: '456 Fifth Avenue, New York, NY 10018',
    phone: '+1 (212) 555-0200',
    hours: 'Mon-Sat: 9am-9pm, Sun: 10am-7pm'
  },
  {
    city: 'Miami',
    address: '789 Ocean Drive, Miami Beach, FL 33139',
    phone: '+1 (305) 555-0300',
    hours: 'Mon-Sun: 9am-8pm'
  }
];

const contactMethods = [
  {
    icon: Phone,
    title: 'Call Us',
    description: 'Speak with our beauty experts',
    value: '+1 (800) VOLURÉ',
    color: '#d4a5a5'
  },
  {
    icon: Mail,
    title: 'Email Us',
    description: 'We respond within 24 hours',
    value: 'hello@volure.com',
    color: '#c9b8d3'
  },
  {
    icon: Clock,
    title: 'Live Chat',
    description: 'Available Mon-Fri 9am-6pm PST',
    value: 'Start Chat',
    color: '#d4a5a5'
  }
];

export default function ContactPage() {
  return (
    <div className="min-h-screen pt-32 pb-24 px-6">
      <div className="max-w-7xl mx-auto">

        {/* Header */}
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="text-center mb-16">
          <h1 className="font-['Playfair_Display'] text-5xl md:text-7xl mb-4">Get in Touch</h1>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            We'd love to hear from you. Reach out to us for any questions, bookings, or collaborations.
          </p>
        </motion.div>

        {/* Contact Methods */}
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }} className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-16">
          {contactMethods.map((method, index) => {
            const Icon = method.icon;
            return (
              <motion.div
                key={method.title}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 + index * 0.1 }}
                whileHover={{ y: -5 }}
              >
                <div className="bg-white rounded-3xl shadow-sm hover:shadow-xl transition-shadow text-center h-full">
                  <div className="p-8">
                    <div className="w-16 h-16 rounded-full mx-auto mb-4 flex items-center justify-center" style={{ backgroundColor: `${method.color}20` }}>
                      <Icon className="w-8 h-8" style={{ color: method.color }} />
                    </div>
                    <h3 className="font-['Playfair_Display'] text-xl mb-2">{method.title}</h3>
                    <p className="text-sm text-gray-600 mb-3">{method.description}</p>
                    <p className="font-medium" style={{ color: method.color }}>{method.value}</p>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </motion.div>

        {/* Main Content Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 mb-16">
          {/* Contact Form */}
          <motion.div initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.3 }}>
            <div className="bg-white rounded-3xl shadow-sm p-8">
              <h2 className="font-['Playfair_Display'] text-3xl mb-6">Send us a Message</h2>
              <form className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm mb-2">First Name</label>
                    <input type="text" placeholder="Jane" className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:outline-none focus:border-[#d4a5a5] transition-colors" />
                  </div>
                  <div>
                    <label className="block text-sm mb-2">Last Name</label>
                    <input type="text" placeholder="Doe" className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:outline-none focus:border-[#d4a5a5] transition-colors" />
                  </div>
                </div>

                <div>
                  <label className="block text-sm mb-2">Email</label>
                  <input type="email" placeholder="jane@example.com" className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:outline-none focus:border-[#d4a5a5] transition-colors" />
                </div>

                <div>
                  <label className="block text-sm mb-2">Phone (Optional)</label>
                  <input type="tel" placeholder="+1 (555) 000-0000" className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:outline-none focus:border-[#d4a5a5] transition-colors" />
                </div>

                <div>
                  <label className="block text-sm mb-2">Subject</label>
                  <select className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:outline-none focus:border-[#d4a5a5] transition-colors">
                    <option>General Inquiry</option>
                    <option>Product Question</option>
                    <option>Spa Booking</option>
                    <option>Collaboration</option>
                    <option>Feedback</option>
                  </select>
                </div>

                <div>
                  <label className="block text-sm mb-2">Message</label>
                  <textarea rows={5} placeholder="Tell us how we can help you..." className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:outline-none focus:border-[#d4a5a5] transition-colors resize-none" />
                </div>

                <button type="submit" className="w-full bg-[#d4a5a5] hover:bg-[#c19595] text-white py-6 rounded-full shadow-lg flex items-center justify-center gap-2">
                  <Send className="w-5 h-5" /> Send Message
                </button>
              </form>
            </div>
          </motion.div>

          {/* Locations */}
          <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.4 }} className="space-y-6">
            <h2 className="font-['Playfair_Display'] text-3xl mb-6">Visit Our Locations</h2>
            {locations.map((location, index) => (
              <motion.div key={location.city} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.5 + index * 0.1 }} whileHover={{ scale: 1.02 }}>
                <div className="bg-white rounded-3xl shadow-sm p-6 hover:shadow-xl transition-shadow">
                  <h3 className="font-['Playfair_Display'] text-2xl mb-4">{location.city}</h3>
                  <div className="space-y-3">
                    <div className="flex items-start gap-3">
                      <MapPin className="w-5 h-5 mt-1 flex-shrink-0" style={{ color: '#d4a5a5' }} />
                      <p className="text-gray-600">{location.address}</p>
                    </div>
                    <div className="flex items-center gap-3">
                      <Phone className="w-5 h-5 flex-shrink-0" style={{ color: '#d4a5a5' }} />
                      <p className="text-gray-600">{location.phone}</p>
                    </div>
                    <div className="flex items-center gap-3">
                      <Clock className="w-5 h-5 flex-shrink-0" style={{ color: '#d4a5a5' }} />
                      <p className="text-gray-600">{location.hours}</p>
                    </div>
                  </div>
                  <button className="w-full mt-6 border border-[#d4a5a5] text-[#d4a5a5] hover:bg-[#d4a5a5] hover:text-white rounded-full py-3">Get Directions</button>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>

        {/* Social Media Section */}
        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="bg-gradient-to-br from-[#f5e6e8] to-[#faf8f7] rounded-3xl p-12 text-center">
          <h2 className="font-['Playfair_Display'] text-3xl mb-4">Follow Our Journey</h2>
          <p className="text-gray-600 mb-8 max-w-2xl mx-auto">Stay connected for beauty tips, exclusive offers, and behind-the-scenes moments</p>
          <div className="flex justify-center gap-4">
            {[
              { icon: Instagram, label: 'Instagram', color: '#E4405F' },
              { icon: Facebook, label: 'Facebook', color: '#1877F2' },
              { icon: Twitter, label: 'Twitter', color: '#1DA1F2' }
            ].map((social) => {
              const Icon = social.icon;
              return (
                <motion.a key={social.label} href="#" whileHover={{ scale: 1.1, y: -5 }} whileTap={{ scale: 0.9 }} className="w-14 h-14 rounded-full bg-white flex items-center justify-center shadow-lg hover:shadow-xl transition-shadow" style={{ color: social.color }}>
                  <Icon className="w-6 h-6" />
                </motion.a>
              );
            })}
          </div>
        </motion.div>

      </div>
    </div>
  );
}
