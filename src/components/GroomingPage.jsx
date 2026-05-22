<<<<<<< HEAD
import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { Scissors, Clock, Check, Award, Users, Sparkles } from 'lucide-react';

const SERVICES_API_BASE = "http://localhost/valoure/get_services.php";

const toIncludesArray = (benefits) => {
  if (Array.isArray(benefits)) return benefits.filter(Boolean);
  if (typeof benefits !== "string") return [];
  return benefits
    .split(",")
    .map((b) => b.trim())
    .filter(Boolean);
};

const toImageUrl = (image) => {
  if (!image) return image;
  if (typeof image !== "string") return image;
  if (image.startsWith("http")) return image;
  return `http://localhost/valoure/${image}`;
};

const normalizeService = (row) => {
  const discountPrice =
    row.discountPrice ?? row.discount_price ?? row.discountprice ?? "";

  return {
    ...row,
    duration: row.duration ? Number(row.duration) : row.duration,
    discountPrice,
    image: toImageUrl(row.image),
    includes: toIncludesArray(row.benefits),
  };
};
=======
import { useState } from 'react';
import { motion } from 'framer-motion';
import { Scissors, Clock, DollarSign, Check, Award, Users, Sparkles } from 'lucide-react';

const services = [
  {
    id: 1,
    name: 'Signature Haircut',
    description: 'Precision cut tailored to your style and face shape, includes consultation and styling',
    duration: 45,
    price: 65,
    image: 'https://images.unsplash.com/photo-1759134155377-4207d89b39ec?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080',
    includes: ['Style Consultation', 'Precision Cut', 'Wash & Style', 'Hot Towel Finish']
  },
  {
    id: 2,
    name: 'Royal Shave Experience',
    description: 'Traditional hot towel shave with premium products for the ultimate grooming ritual',
    duration: 40,
    price: 55,
    image: 'https://images.unsplash.com/photo-1759134248487-e8baaf31e33e?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080',
    includes: ['Hot Towel Treatment', 'Straight Razor Shave', 'Face Massage', 'Premium Aftershave']
  },
  {
    id: 3,
    name: 'Beard Sculpting',
    description: 'Expert beard trimming and shaping to maintain your signature look',
    duration: 30,
    price: 45,
    image: 'https://images.unsplash.com/photo-1711639838283-e3e878d1b7c1?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080',
    includes: ['Beard Assessment', 'Precise Trimming', 'Styling & Shaping', 'Beard Oil Treatment']
  },
  {
    id: 4,
    name: 'Executive Package',
    description: 'Complete grooming experience combining haircut, shave, and facial treatment',
    duration: 90,
    price: 145,
    image: 'https://images.unsplash.com/photo-1642969707075-71a8b89bce7d?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080',
    includes: ['Signature Haircut', 'Hot Towel Shave', 'Facial Treatment', 'Complimentary Beverage']
  }
];
>>>>>>> a69a8d52ec3859a667f2e97e54c066d318036fea

const features = [
  { icon: Award, title: 'Master Barbers', description: 'Expert craftsmen with years of experience' },
  { icon: Sparkles, title: 'Premium Products', description: 'Only the finest grooming products' },
  { icon: Users, title: 'Private Suites', description: 'Exclusive, comfortable environment' }
];

const timeSlots = [
  '9:00 AM', '10:00 AM', '11:00 AM', '12:00 PM', 
  '2:00 PM', '3:00 PM', '4:00 PM', '5:00 PM', '6:00 PM'
];

export default function GroomingPage() {
<<<<<<< HEAD
 const [services, setServices] = useState([]);
=======
>>>>>>> a69a8d52ec3859a667f2e97e54c066d318036fea
 const [selectedService, setSelectedService] = useState(null);
const [selectedDate, setSelectedDate] = useState(new Date().toISOString().split('T')[0]);
const [selectedTime, setSelectedTime] = useState(null);

<<<<<<< HEAD
  useEffect(() => {
    const fetchGrooming = async () => {
      try {
        const res = await fetch(`${SERVICES_API_BASE}?category=grooming`);
        const data = await res.json();
        if (data.status === "success") {
          setServices(
            (data.services || [])
              .filter((s) => s?.category === "grooming")
              .map(normalizeService)
          );
        } else {
          setServices([]);
        }
      } catch (err) {
        console.error("Error fetching grooming services:", err);
        setServices([]);
      }
    };

    fetchGrooming();
  }, []);

=======
>>>>>>> a69a8d52ec3859a667f2e97e54c066d318036fea
  const handleBooking = () => {
    if (selectedService && selectedDate && selectedTime) {
      alert('Grooming appointment confirmed! See you soon.');
    }
  };

  return (
    <div className="min-h-screen pt-32 pb-24 px-6">
      {/* Hero Section */}
      <div className="max-w-7xl mx-auto mb-20 text-center">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
          <div className="inline-flex items-center gap-2 px-6 py-2 bg-[#e8e5e5] rounded-full mb-6 justify-center">
            <Scissors className="w-4 h-4 text-[#a89d9d]" />
            <span className="text-sm text-[#a89d9d]">Gentlemen's Grooming</span>
          </div>
          <h1 className="font-['Playfair_Display'] text-5xl md:text-7xl mb-6">Modern Barbershop</h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Where tradition meets contemporary style. Experience grooming elevated to an art form.
          </p>
        </motion.div>

        {/* Features */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-12">
          {features.map((feature, index) => {
            const Icon = feature.icon;
            return (
              <motion.div key={feature.title} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 + index * 0.1 }}>
                <div className="bg-white rounded-3xl shadow-sm hover:shadow-lg transition-shadow p-6 text-center">
                  <div className="w-12 h-12 rounded-full bg-[#e8e5e5] flex items-center justify-center mx-auto mb-4">
                    <Icon className="w-6 h-6 text-[#a89d9d]" />
                  </div>
                  <h3 className="text-lg mb-2">{feature.title}</h3>
                  <p className="text-sm text-gray-600">{feature.description}</p>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>

      {/* Services */}
      <div className="max-w-7xl mx-auto mb-16">
        <motion.h2 initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="font-['Playfair_Display'] text-4xl md:text-5xl text-center mb-12">
          Grooming Services
        </motion.h2>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {services.map((service, index) => (
            <motion.div key={service.id} initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: index * 0.1 }}>
              <div
                className={`overflow-hidden cursor-pointer transition-all duration-300 bg-white rounded-3xl shadow-sm ${selectedService === service.id ? 'ring-2 ring-[#a89d9d] shadow-2xl' : 'hover:shadow-xl'}`}
                onClick={() => setSelectedService(service.id)}
              >
<<<<<<< HEAD
                <div className="grid grid-cols-1 md:grid-cols-5 h-full">
                  {/* Image */}
                  <div className="relative h-64 md:h-full md:col-span-2">
=======
                <div className="grid grid-cols-1 md:grid-cols-5">
                  {/* Image */}
                  <div className="relative aspect-square md:aspect-auto md:col-span-2">
>>>>>>> a69a8d52ec3859a667f2e97e54c066d318036fea
                    <img src={service.image} alt={service.name} className="w-full h-full object-cover" />
                    {selectedService === service.id && (
                      <div className="absolute top-4 right-4 w-8 h-8 rounded-full bg-[#a89d9d] flex items-center justify-center">
                        <Check className="w-5 h-5 text-white" />
                      </div>
                    )}
                  </div>

                  {/* Content */}
                  <div className="p-6 flex flex-col justify-between md:col-span-3">
                    <div>
                      <h3 className="font-['Playfair_Display'] text-2xl mb-3">{service.name}</h3>
                      <p className="text-gray-600 mb-4 text-sm">{service.description}</p>

                      <div className="space-y-2 mb-4">
                        {service.includes.map((item) => (
                          <div key={item} className="flex items-center gap-2 text-sm">
                            <Check className="w-4 h-4 text-[#a89d9d]" />
                            <span className="text-gray-600">{item}</span>
                          </div>
                        ))}
                      </div>
                    </div>

                    <div className="flex items-center justify-between pt-4 border-t border-gray-100 text-sm text-gray-600">
                      <div className="flex items-center gap-4">
                        <div className="flex items-center gap-1"><Clock className="w-4 h-4" /> <span>{service.duration} min</span></div>
<<<<<<< HEAD
                        <div className="flex items-center gap-1">
                          {service.discountPrice && parseFloat(service.discountPrice) > 0 ? (
                            <div className="flex items-center gap-2">
                              <span className="text-gray-400 line-through">Rs.{service.price}</span>
                              <span className="font-semibold text-[#a89d9d]">Rs.{service.discountPrice}</span>
                            </div>
                          ) : (
                            <span>Rs.{service.price}</span>
                          )}
                        </div>
=======
                        <div className="flex items-center gap-1"><DollarSign className="w-4 h-4" /> <span>${service.price}</span></div>
>>>>>>> a69a8d52ec3859a667f2e97e54c066d318036fea
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Booking Section */}
      {selectedService && (
        <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} className="max-w-7xl mx-auto">
          <div className="bg-gradient-to-br from-[#e8e5e5] to-white rounded-3xl p-8 shadow-xl">
            <h2 className="font-['Playfair_Display'] text-3xl mb-8 text-center">Book Your Appointment</h2>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              {/* Calendar */}
              <div>
                <h3 className="mb-4">Select Date</h3>
                <input type="date" value={selectedDate} min={new Date().toISOString().split('T')[0]} onChange={(e) => setSelectedDate(e.target.value)} className="rounded-2xl border border-gray-200 p-4 w-full" />
              </div>

              {/* Time Slots */}
              <div>
                <h3 className="mb-4">Select Time</h3>
                <div className="grid grid-cols-2 gap-3 mb-8">
                  {timeSlots.map((time) => (
                    <button key={time} onClick={() => setSelectedTime(time)}
                      className={`py-3 px-4 rounded-xl transition-all duration-300 ${selectedTime === time ? 'bg-[#a89d9d] text-white shadow-lg' : 'bg-white text-gray-700 hover:bg-[#e8e5e5] border border-gray-200'}`}>
                      {time}
                    </button>
                  ))}
                </div>

                {/* Booking Summary */}
                {selectedDate && selectedTime && (
                  <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="p-6 bg-white rounded-2xl shadow-lg">
                    <h4 className="font-['Playfair_Display'] text-xl mb-4">Appointment Details</h4>
                    <div className="space-y-2 text-sm mb-6">
<<<<<<< HEAD
                      {(() => {
                        const selectedSvc = services.find((s) => s.id === selectedService);
                        const displayPrice = selectedSvc?.discountPrice || selectedSvc?.price;
                        return (
                          <>
                            <div className="flex justify-between"><span className="text-gray-600">Service:</span> <span>{selectedSvc?.name}</span></div>
                      <div className="flex justify-between"><span className="text-gray-600">Date:</span> <span>{selectedDate}</span></div>
                      <div className="flex justify-between"><span className="text-gray-600">Time:</span> <span>{selectedTime}</span></div>
                            <div className="flex justify-between text-lg pt-3 border-t border-gray-200">
                              <span>Total:</span>
                              <span className="font-['Playfair_Display']">
                                {selectedSvc?.discountPrice ? (
                                  <span>
                                    <span className="text-gray-400 line-through mr-2">Rs.{selectedSvc.price}</span>
                                    <span className="text-[#a89d9d]">Rs.{selectedSvc.discountPrice}</span>
                                  </span>
                                ) : (
                                  <span>Rs.{displayPrice}</span>
                                )}
                              </span>
                            </div>
                          </>
                        );
                      })()}
=======
                      <div className="flex justify-between"><span className="text-gray-600">Service:</span> <span>{services.find(s => s.id === selectedService)?.name}</span></div>
                      <div className="flex justify-between"><span className="text-gray-600">Date:</span> <span>{selectedDate}</span></div>
                      <div className="flex justify-between"><span className="text-gray-600">Time:</span> <span>{selectedTime}</span></div>
                      <div className="flex justify-between text-lg pt-3 border-t border-gray-200"><span>Total:</span> <span className="font-['Playfair_Display']">${services.find(s => s.id === selectedService)?.price}</span></div>
>>>>>>> a69a8d52ec3859a667f2e97e54c066d318036fea
                    </div>
                    <button onClick={handleBooking} className="w-full bg-[#a89d9d] hover:bg-[#998d8d] text-white py-6 rounded-full shadow-lg">Confirm Appointment</button>
                  </motion.div>
                )}
              </div>
            </div>
          </div>
        </motion.div>
      )}
    </div>
  );
}
