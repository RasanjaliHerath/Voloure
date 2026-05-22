import { motion } from 'framer-motion';
import { Sparkles, Instagram, Facebook, Twitter, Mail } from 'lucide-react';
import { Link } from 'react-router-dom';

const footerLinks = {
  shop: [
    { name: 'New Arrivals', path: '/shop' },
    { name: 'Skincare', path: '/shop/skincare' },
    { name: 'Makeup', path: '/shop/makeup' },
    { name: 'Fragrance', path: '/shop/fragrance' },
<<<<<<< HEAD
    { name: 'Gift Sets', path: '/gifts' },
=======
    { name: 'Gift Sets', path: '/shop/gifts' },
>>>>>>> a69a8d52ec3859a667f2e97e54c066d318036fea
  ],
  experience: [
    { name: 'Book Spa', path: '/spa' },
    { name: 'Virtual Consultation', path: '/consultation' },
    { name: 'Beauty Classes', path: '/classes' },
    { name: 'Membership', path: '/membership' },
  ],
  company: [
    { name: 'About Us', path: '/about' },
    { name: 'Our Story', path: '/story' },
    { name: 'Careers', path: '/careers' },
    { name: 'Press', path: '/press' },
    { name: 'Contact', path: '/contact' },
  ],
  support: [
    { name: 'FAQ', path: '/faq' },
    { name: 'Shipping', path: '/shipping' },
    { name: 'Returns', path: '/returns' },
    { name: 'Privacy Policy', path: '/privacy' },
    { name: 'Terms', path: '/terms' },
  ],
};

const socialLinks = [
  { icon: Instagram, href: '#', label: 'Instagram' },
  { icon: Facebook, href: '#', label: 'Facebook' },
  { icon: Twitter, href: '#', label: 'Twitter' },
  { icon: Mail, href: '#', label: 'Email' },
];

export default function Footer() {
  return (
    <footer className="bg-gradient-to-b from-white to-[#faf8f7] pt-20 pb-8 px-6">
      <div className="max-w-7xl mx-auto">
        {/* Main Footer Content */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-12 mb-16">
          {/* Brand Section */}
          <div className="lg:col-span-2">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="flex items-center gap-2 mb-4"
            >
              <Sparkles className="w-6 h-6" style={{ color: '#d4a5a5' }} />
              <span className="font-['Playfair_Display'] text-2xl">Voluré</span>
            </motion.div>
            <p className="text-gray-600 mb-6 max-w-sm">
              Redefining modern luxury in beauty. Experience the art of self-care with our curated collection of premium products and spa services.
            </p>

            {/* Social Icons */}
            <div className="flex gap-4">
              {socialLinks.map((social) => {
                const Icon = social.icon;
                return (
                  <motion.a
                    key={social.label}
                    href={social.href}
                    whileHover={{ scale: 1.1, y: -2 }}
                    whileTap={{ scale: 0.9 }}
                    className="w-10 h-10 rounded-full bg-[#f5e6e8] flex items-center justify-center hover:bg-[#d4a5a5] hover:text-white transition-all duration-300"
                    aria-label={social.label}
                  >
                    <Icon className="w-5 h-5" />
                  </motion.a>
                );
              })}
            </div>
          </div>

          {/* Footer Link Sections */}
          <div>
            <h4 className="font-['Playfair_Display'] text-lg mb-4">Shop</h4>
            <ul className="space-y-2">
              {footerLinks.shop.map((link) => (
                <li key={link.name}>
                  <Link to={link.path} className="text-gray-600 hover:text-[#d4a5a5] transition-colors">
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="font-['Playfair_Display'] text-lg mb-4">Experience</h4>
            <ul className="space-y-2">
              {footerLinks.experience.map((link) => (
                <li key={link.name}>
                  <Link to={link.path} className="text-gray-600 hover:text-[#d4a5a5] transition-colors">
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="font-['Playfair_Display'] text-lg mb-4">Company</h4>
            <ul className="space-y-2">
              {footerLinks.company.map((link) => (
                <li key={link.name}>
                  <Link to={link.path} className="text-gray-600 hover:text-[#d4a5a5] transition-colors">
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Newsletter Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="bg-gradient-to-r from-[#f5e6e8] to-[#faf8f7] rounded-3xl p-8 md:p-12 mb-12"
        >
          <div className="max-w-2xl mx-auto text-center">
            <h3 className="font-['Playfair_Display'] text-3xl mb-4">Join Our Beauty Community</h3>
            <p className="text-gray-600 mb-6">
              Subscribe for exclusive offers, beauty tips, and early access to new collections
            </p>
            <div className="flex flex-col sm:flex-row gap-3 max-w-md mx-auto">
              <input
                type="email"
                placeholder="Enter your email"
                className="flex-1 px-6 py-3 rounded-full border border-gray-200 focus:outline-none focus:border-[#d4a5a5] transition-colors"
              />
              <button className="px-8 py-3 bg-[#d4a5a5] text-white rounded-full hover:bg-[#c19595] transition-colors">
                Subscribe
              </button>
            </div>
          </div>
        </motion.div>

        {/* Bottom Bar */}
        <div className="pt-8 border-t border-gray-200">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4 text-sm text-gray-500">
            <p>© 2025 Voluré. All rights reserved.</p>
            <div className="flex gap-6">
              <Link to="/privacy" className="hover:text-[#d4a5a5] transition-colors">
                Privacy Policy
              </Link>
              <Link to="/terms" className="hover:text-[#d4a5a5] transition-colors">
                Terms of Service
              </Link>
              <Link to="/cookies" className="hover:text-[#d4a5a5] transition-colors">
                Cookie Policy
              </Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
