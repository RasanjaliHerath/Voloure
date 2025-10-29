import { ArrowRight, Mail, MapPin, Phone, Sparkles } from 'lucide-react';

const CTA = () => (
  <section className="py-16 lg:py-24 bg-gradient-to-r from-yellow-400 to-yellow-600">
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="text-center max-w-4xl mx-auto">
        <h2 className="text-5xl lg:text-6xl font-bold text-black mb-8">
          Ready to Experience
          <span className="block">Luxury Fashion?</span>
        </h2>
        <p className="text-xl text-black/80 mb-12 leading-relaxed">
          Join thousands of fashion enthusiasts who trust LUXE for their luxury wardrobe. 
          Discover pieces that define your unique style.
        </p>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12">
          <div className="flex flex-col items-center space-y-4">
            <div className="w-16 h-16 bg-black/10 rounded-2xl flex items-center justify-center">
              <Mail className="h-8 w-8 text-black" />
            </div>
            <div>
              <h3 className="font-bold text-black">Email Us</h3>
              <p className="text-black/70">hello@luxe.com</p>
            </div>
          </div>
          <div className="flex flex-col items-center space-y-4">
            <div className="w-16 h-16 bg-black/10 rounded-2xl flex items-center justify-center">
              <Phone className="h-8 w-8 text-black" />
            </div>
            <div>
              <h3 className="font-bold text-black">Call Us</h3>
              <p className="text-black/70">+1 (555) 123-4567</p>
            </div>
          </div>
          <div className="flex flex-col items-center space-y-4">
            <div className="w-16 h-16 bg-black/10 rounded-2xl flex items-center justify-center">
              <MapPin className="h-8 w-8 text-black" />
            </div>
            <div>
              <h3 className="font-bold text-black">Visit Us</h3>
              <p className="text-black/70">Fifth Avenue, New York</p>
            </div>
          </div>
        </div>
        <div className="flex flex-col sm:flex-row gap-6 justify-center">
          <button className="inline-flex items-center px-12 py-4 bg-black text-white font-semibold rounded-xl hover:scale-105 transform transition-all duration-300 shadow-lg hover:shadow-xl">
            Shop Collection
            <ArrowRight className="ml-2 h-5 w-5" />
          </button>
          <button className="inline-flex items-center px-12 py-4 border-2 border-black text-black font-semibold rounded-xl hover:bg-black hover:text-white transition-all duration-300">
            <Sparkles className="mr-2 h-5 w-5" />
            Book Consultation
          </button>
        </div>
      </div>
    </div>
  </section>
);

export default CTA;
