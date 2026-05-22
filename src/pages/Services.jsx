import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { Sparkles, ArrowRight, Scissors, ShoppingBag, Flower2 } from 'lucide-react';

const services = [
  {
    id: 'spa',
    icon: Flower2,
    title: 'Beauty Salons & Spas',
    subtitle: 'Rejuvenate & Restore',
    description: 'Indulge in luxurious spa treatments, facials, and wellness experiences designed to restore your natural radiance and inner peace.',
    image: 'https://images.unsplash.com/photo-1761470575018-135c213340eb?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080',
    features: ['Signature Facials', 'Body Treatments', 'Massage Therapy', 'Wellness Packages'],
    color: '#d4a5a5',
    gradient: 'from-[#f5e6e8] to-[#d4a5a5]/20',
    page: '/spa'
  },
  {
    id: 'cosmetics',
    icon: ShoppingBag,
    title: 'Cosmetics Retail',
    subtitle: 'Shop Luxury Beauty',
    description: 'Discover our curated collection of premium skincare, makeup, and beauty essentials crafted for the modern connoisseur.',
    image: 'https://images.unsplash.com/photo-1760538567637-eb525c5f9984?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080',
    features: ['Luxury Skincare', 'Premium Makeup', 'Fragrance Collection', 'Beauty Tools'],
    color: '#c9b8d3',
    gradient: 'from-[#ede8f5] to-[#c9b8d3]/20',
<<<<<<< HEAD
    page: '/cosmetics'
=======
    page: '/shop'
>>>>>>> a69a8d52ec3859a667f2e97e54c066d318036fea
  },
  {
    id: 'grooming',
    icon: Scissors,
    title: 'Barbershops & Grooming',
    subtitle: 'Refined Gentlemen',
    description: 'Experience sophisticated grooming services in our luxury barbershop, where traditional craftsmanship meets modern style.',
    image: 'https://images.unsplash.com/photo-1711639838283-e3e878d1b7c1?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080',
    features: ['Classic Haircuts', 'Beard Grooming', 'Hot Towel Shaves', 'Men\'s Skincare'],
    color: '#a89d9d',
    gradient: 'from-[#e8e5e5] to-[#a89d9d]/20',
    page: '/grooming'
  }
];

export default function ServicesPage() {
  const navigate = useNavigate(); // <-- React Router hook

  return (
    <div className="min-h-screen pt-32 pb-24 px-6">
      {/* Header */}
      <div className="max-w-7xl mx-auto mb-20">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="text-center">
          <div className="inline-flex items-center gap-2 px-6 py-2 bg-[#f5e6e8] rounded-full mb-6">
            <Sparkles className="w-4 h-4" style={{ color: '#d4a5a5' }} />
            <span className="text-sm" style={{ color: '#d4a5a5' }}>Explore Our Services</span>
          </div>
          <h1 className="font-['Playfair_Display'] text-5xl md:text-7xl mb-6">Your Beauty Destination</h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
            Choose your experience from our three signature service categories, each designed to elevate your beauty journey
          </p>
        </motion.div>
      </div>

      {/* Services Grid */}
      <div className="max-w-7xl mx-auto space-y-12">
        {services.map((service, index) => {
          const Icon = service.icon;
          return (
            <motion.div
              key={service.id}
              initial={{ opacity: 0, y: 50 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.2 }}
              whileHover={{ scale: 1.02 }}
              className="group cursor-pointer"
              onClick={() => navigate(service.page)} // <-- navigate to page
            >
              <div className={`bg-gradient-to-br ${service.gradient} rounded-3xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-500`}>
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 p-8 lg:p-12">
                  {/* Content */}
                  <div className={`flex flex-col justify-center ${index % 2 === 1 ? 'lg:order-2' : ''}`}>
                    <div className="w-16 h-16 rounded-full flex items-center justify-center mb-6" style={{ backgroundColor: `${service.color}20` }}>
                      <Icon className="w-8 h-8" style={{ color: service.color }} />
                    </div>
                    <p className="text-sm tracking-widest uppercase mb-2" style={{ color: service.color }}>{service.subtitle}</p>
                    <h2 className="font-['Playfair_Display'] text-4xl md:text-5xl mb-4">{service.title}</h2>
                    <p className="text-lg text-gray-600 mb-8 leading-relaxed">{service.description}</p>

                    <div className="grid grid-cols-2 gap-4 mb-8">
                      {service.features.map((feature) => (
                        <div key={feature} className="flex items-center gap-2">
                          <div className="w-2 h-2 rounded-full" style={{ backgroundColor: service.color }} />
                          <span className="text-sm text-gray-700">{feature}</span>
                        </div>
                      ))}
                    </div>

                    <div>
                      <button 
                        className="rounded-full px-8 py-6 text-white shadow-lg hover:shadow-xl transition-all flex items-center"
                        style={{ backgroundColor: service.color }}
                        onClick={() => navigate(service.page)} // <-- navigate on button click
                      >
                        Explore {service.title.split('&')[0].trim()}
                        <ArrowRight className="w-5 h-5 ml-2 transition-transform group-hover:translate-x-1" />
                      </button>
                    </div>
                  </div>

                  {/* Image */}
                  <div className={`relative ${index % 2 === 1 ? 'lg:order-1' : ''}`}>
                    <div className="aspect-[4/3] rounded-2xl overflow-hidden">
                      <img
                        src={service.image}
                        alt={service.title}
                        className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent" />
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          );
        })}
      </div>

      {/* Bottom CTA */}
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="max-w-4xl mx-auto mt-24"
      >
        <div className="bg-gradient-to-br from-[#c9b8d3] via-[#d4a5a5] to-[#f5e6e8] rounded-3xl p-12 text-center text-white">
          <h2 className="font-['Playfair_Display'] text-4xl mb-4">Not Sure Where to Start?</h2>
          <p className="text-xl mb-8 text-white/90">Book a complimentary consultation with our beauty experts</p>
          <button 
            onClick={() => navigate('/contact')}
            className="bg-white text-black hover:bg-white/90 px-8 py-6 rounded-full shadow-xl"
          >
            Get in Touch
          </button>
        </div>
      </motion.div>
    </div>
  );
}
