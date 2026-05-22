// Testimonials.jsx
import { motion } from 'framer-motion';
import  ImageWithFallback  from './ui/ImageWithFallback';
import { Star, Quote } from 'lucide-react';
<<<<<<< HEAD
import tes1 from '../assets/Voluredi/tes1.webp';
import tes2 from '../assets/Voluredi/tes2.webp';
import tes3 from '../assets/Voluredi/tes3.webp';

=======
>>>>>>> a69a8d52ec3859a667f2e97e54c066d318036fea

const testimonials = [
  {
    id: 1,
    name: 'Sarah Johnson',
    role: 'Beauty Influencer',
<<<<<<< HEAD
    image: tes1,
=======
    image: 'https://images.unsplash.com/photo-1753161023962-665967602405?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxiZWF1dHklMjBjdXN0b21lciUyMGhhcHB5fGVufDF8fHx8MTc2MTQ1MTE4M3ww&ixlib=rb-4.1.0&q=80&w=1080',
>>>>>>> a69a8d52ec3859a667f2e97e54c066d318036fea
    quote: 'Voluré has completely transformed my skincare routine. The quality is unmatched, and my skin has never looked better.',
    rating: 5
  },
  {
    id: 2,
    name: 'Emily Chen',
    role: 'Spa Enthusiast',
<<<<<<< HEAD
    image: tes2,
=======
    image: 'https://images.unsplash.com/photo-1612833833572-4f2709907bc4?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx3b21hbiUyMG5hdHVyYWwlMjBiZWF1dHl8ZW58MXx8fHwxNzYxNTM2MDk3fDA&ixlib=rb-4.1.0&q=80&w=1080',
>>>>>>> a69a8d52ec3859a667f2e97e54c066d318036fea
    quote: 'The spa experience at Voluré is pure luxury. Every visit feels like a journey to serenity and self-care.',
    rating: 5
  },
  {
    id: 3,
    name: 'Michael Roberts',
    role: 'Professional',
<<<<<<< HEAD
    image: tes3,
=======
    image: 'https://images.unsplash.com/photo-1640876305588-dbdab5869200?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxlbGVnYW50JTIwd29tYW4lMjBwb3J0cmFpdHxlbnwxfHx8fDE3NjE0NjAxMTF8MA&ixlib=rb-4.1.0&q=80&w=1080',
>>>>>>> a69a8d52ec3859a667f2e97e54c066d318036fea
    quote: 'From grooming services to premium products, Voluré delivers excellence in every detail. Truly world-class.',
    rating: 5
  }
];

export default function Testimonials() {
  return (
    <section id="testimonials" className="py-24 px-6 bg-gradient-to-b from-white to-[#f5e6e8]">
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
            What Our Clients Love
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Join thousands of satisfied clients who have discovered their radiance
          </p>
        </motion.div>

        {/* Testimonials Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {testimonials.map((testimonial, index) => (
            <motion.div
              key={testimonial.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.15, duration: 0.6 }}
              whileHover={{ y: -10 }}
              className="group"
            >
              <div className="bg-white rounded-3xl p-8 shadow-lg hover:shadow-2xl transition-all duration-500 h-full flex flex-col">
                {/* Quote Icon */}
                <div className="mb-6">
                  <Quote className="w-10 h-10 opacity-20" style={{ color: '#d4a5a5' }} />
                </div>

                {/* Rating */}
                <div className="flex gap-1 mb-6">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <Star key={i} className="w-5 h-5 fill-current" style={{ color: '#d4a5a5' }} />
                  ))}
                </div>

                {/* Quote Text */}
                <p className="text-gray-700 mb-8 italic font-['Cormorant_Garamond'] text-lg leading-relaxed flex-grow">
                  "{testimonial.quote}"
                </p>

                {/* Author */}
                <div className="flex items-center gap-4">
                  <div className="relative">
                    <div className="w-14 h-14 rounded-full overflow-hidden ring-2 ring-[#d4a5a5]/20">
                      <ImageWithFallback
                        src={testimonial.image}
                        alt={testimonial.name}
                        className="w-full h-full object-cover"
                      />
                    </div>
                    <motion.div
                      animate={{ 
                        scale: [1, 1.1, 1],
                        opacity: [0.5, 1, 0.5]
                      }}
                      transition={{ repeat: Infinity, duration: 2 }}
                      className="absolute inset-0 rounded-full bg-[#d4a5a5]/20"
                    />
                  </div>
                  <div>
                    <p className="font-['Playfair_Display'] text-lg">{testimonial.name}</p>
                    <p className="text-sm text-gray-500">{testimonial.role}</p>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Decorative Shimmer Line */}
        <motion.div
          initial={{ scaleX: 0 }}
          whileInView={{ scaleX: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.8, duration: 1.5 }}
          className="h-px bg-gradient-to-r from-transparent via-[#d4a5a5] to-transparent mt-16 mx-auto max-w-md"
        />
      </div>
    </section>
  );
}
