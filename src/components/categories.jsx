import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { Sparkles, ShoppingBag, Scissors } from 'lucide-react';
<<<<<<< HEAD
import spa from '../assets/Voluredi/spa.webp';
import cosmatic from '../assets/Voluredi/cosmatic.webp';
import barber from '../assets/Voluredi/barber.webp';
=======
>>>>>>> a69a8d52ec3859a667f2e97e54c066d318036fea

const categories = [
  {
    title: 'Beauty Salons & Spas',
    description: 'Indulge in our luxurious spa experiences',
    icon: Sparkles,
<<<<<<< HEAD
    image:spa,  
=======
    image:
      'https://images.unsplash.com/photo-1716893933701-73d59789bba7?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxiZWF1dHklMjBzcGElMjBzZXJlbmV8ZW58MXx8fHwxNzYxNTM2MDk0fDA&ixlib=rb-4.1.0&q=80&w=1080',
    gradient: 'from-[#f5e6e8]/90 to-[#d4a5a5]/90',
>>>>>>> a69a8d52ec3859a667f2e97e54c066d318036fea
    path: '/spa',
  },
  {
    title: 'Cosmetics Retail',
    description: 'Premium beauty products curated for you',
    icon: ShoppingBag,
<<<<<<< HEAD
    image:cosmatic,
=======
    image:
      'https://images.unsplash.com/photo-1654973433534-1238e06f6b38?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjb3NtZXRpY3MlMjBtYWtldXAlMjBsdXh1cnl8ZW58MXx8fHwxNzYxNTM2MDk0fDA&ixlib=rb-4.1.0&q=80&w=1080',
    gradient: 'from-[#c9b8d3]/90 to-[#d4a5a5]/90',
>>>>>>> a69a8d52ec3859a667f2e97e54c066d318036fea
    path: '/shop',
  },
  {
    title: 'Barbershops & Grooming',
    description: 'Refined grooming for the modern gentleman',
    icon: Scissors,
<<<<<<< HEAD
    image:barber,
=======
    image:
      'https://images.unsplash.com/photo-1662125502527-bb106378d560?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxiYXJiZXIlMjBncm9vbWluZyUyMGVsZWdhbnR8ZW58MXx8fHwxNzYxNTM2MDk1fDA&ixlib=rb-4.1.0&q=80&w=1080',
    gradient: 'from-[#e8d5d0]/90 to-[#d4a5a5]/90',
>>>>>>> a69a8d52ec3859a667f2e97e54c066d318036fea
    path: '/grooming',
  },
];

export default function Categories() {
  return (
    <section
      id="collections"
      className="py-24 px-6 bg-gradient-to-b from-white to-[#faf8f7]"
    >
      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="font-['Playfair_Display'] text-4xl md:text-6xl mb-4">
            Explore Our World
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Discover curated experiences designed to elevate your beauty journey
          </p>
        </motion.div>

        {/* Categories Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {categories.map((category, index) => {
            const Icon = category.icon;
            return (
              <Link key={category.title} to={category.path}>
                <motion.div
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.2, duration: 0.6 }}
                  whileHover={{ y: -10, scale: 1.02 }}
                  className="group relative overflow-hidden rounded-3xl cursor-pointer shadow-lg hover:shadow-2xl transition-all duration-500"
                >
                  {/* Background Image */}
                  <div className="aspect-[4/5] relative overflow-hidden">
                    <img
                      src={category.image}
                      alt={category.title}
                      className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                      loading="lazy"
                    />

                    {/* Gradient Overlay */}
                    <div
                      className={`absolute inset-0 bg-gradient-to-t ${category.gradient} opacity-60 group-hover:opacity-70 transition-opacity duration-500`}
                    />

                    {/* Glow Border */}
                    <div className="absolute inset-0 border-2 border-transparent group-hover:border-white/40 rounded-3xl transition-all duration-500" />
                  </div>

                  {/* Card Content */}
                  <div className="absolute inset-0 p-8 flex flex-col justify-end">
                    <motion.div
                      initial={{ opacity: 0 }}
                      whileInView={{ opacity: 1 }}
                      className="bg-white/90 backdrop-blur-sm rounded-2xl p-6 transform translate-y-4 group-hover:translate-y-0 transition-transform duration-500"
                    >
                      <Icon
                        className="w-8 h-8 mb-3"
                        style={{ color: '#d4a5a5' }}
                      />
                      <h3 className="font-['Playfair_Display'] text-2xl mb-2">
                        {category.title}
                      </h3>
                      <p className="text-gray-600 text-sm">
                        {category.description}
                      </p>
                    </motion.div>
                  </div>
                </motion.div>
              </Link>
            );
          })}
        </div>
      </div>
    </section>
  );
}
