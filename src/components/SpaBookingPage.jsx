import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { Sparkles, Clock, Check } from 'lucide-react';

const SERVICES_API_BASE = "http://localhost/valoure/get_services.php";

const toBenefitsArray = (benefits) => {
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
    price: row.price,
    discountPrice: discountPrice,
    image: toImageUrl(row.image),
    benefits: toBenefitsArray(row.benefits),
  };
};

const timeSlots = [
  '9:00 AM', '10:30 AM', '12:00 PM', '1:30 PM', '3:00 PM', '4:30 PM', '6:00 PM'
];

export default function SpaBookingPage() {
  const [services, setServices] = useState([]);
  const [selectedService, setSelectedService] = useState(null);
const [selectedDate, setSelectedDate] = useState(new Date().toISOString().split('T')[0]);
const [selectedTime, setSelectedTime] = useState(null);

  useEffect(() => {
    const fetchSpaServices = async () => {
      try {
        const res = await fetch(`${SERVICES_API_BASE}?category=spa`);
        const data = await res.json();
        if (data.status === "success") {
          setServices(
            (data.services || [])
              .filter((s) => s?.category === "spa")
              .map(normalizeService)
          );
        } else {
          setServices([]);
        }
      } catch (err) {
        console.error("Error fetching spa services:", err);
        setServices([]);
      }
    };

    fetchSpaServices();
  }, []);

  const handleBooking = () => {
    if (selectedService && selectedDate && selectedTime) {
      alert('Booking confirmed! We look forward to seeing you.');
    }
  };

  return (
    <div className="min-h-screen pt-32 pb-24 px-6 bg-gradient-to-b from-[#f5e6e8] via-white to-[#faf8f7]">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="text-center mb-16">
          <div className="inline-flex items-center gap-2 px-6 py-2 bg-white rounded-full border border-[#d4a5a5]/20 mb-6 justify-center">
            <Sparkles className="w-4 h-4" style={{ color: '#d4a5a5' }} />
            <span className="text-sm" style={{ color: '#d4a5a5' }}>Book Your Experience</span>
          </div>
          <h1 className="font-['Playfair_Display'] text-5xl md:text-7xl mb-4">Spa & Wellness</h1>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Indulge in our signature treatments designed to rejuvenate your body and soul
          </p>
        </motion.div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-16">
          {services.map((service, index) => (
            <motion.div key={service.id} initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: index * 0.1 }}>
              <div
                className={`overflow-hidden cursor-pointer transition-all duration-300 rounded-3xl bg-white shadow-sm ${
                  selectedService === service.id ? 'ring-2 ring-[#d4a5a5] shadow-2xl' : 'hover:shadow-xl'
                }`}
                onClick={() => setSelectedService(service.id)}
              >
                <div className="grid grid-cols-1 md:grid-cols-2 h-full">
                  {/* Image */}
                  <div className="relative h-64 md:h-full">
                    <img src={service.image} alt={service.name} className="w-full h-full object-cover" />
                    {selectedService === service.id && (
                      <div className="absolute top-4 right-4 w-8 h-8 rounded-full bg-[#d4a5a5] flex items-center justify-center">
                        <Check className="w-5 h-5 text-white" />
                      </div>
                    )}
                  </div>

                  {/* Content */}
                  <div className="p-6 flex flex-col justify-between">
                    <div>
                      <h3 className="font-['Playfair_Display'] text-2xl mb-3">{service.name}</h3>
                      <p className="text-gray-600 mb-4 text-sm leading-relaxed">{service.description}</p>
                      <div className="grid grid-cols-2 gap-2 mb-4">
                        {service.benefits.map((benefit) => (
                          <div key={benefit} className="flex items-center gap-2 text-sm">
                            <div className="w-1.5 h-1.5 rounded-full bg-[#d4a5a5]" />
                            <span className="text-gray-600">{benefit}</span>
                          </div>
                        ))}
                      </div>
                    </div>

                    <div className="flex items-center justify-between pt-4 border-t border-gray-100 text-sm text-gray-600">
                      <div className="flex items-center gap-4">
                        <div className="flex items-center gap-1"><Clock className="w-4 h-4" /> <span>{service.duration} min</span></div>
                        <div className="flex items-center gap-1">
                          {service.discountPrice ? (
                            <div className="flex items-center gap-2">
                              <span className="text-gray-400 line-through">Rs.{service.price}</span>
                              <span className="font-semibold text-[#d4a5a5]">Rs.{service.discountPrice}</span>
                            </div>
                          ) : (
                            <span>Rs.{service.price}</span>
                          )}
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Booking Section */}
        {selectedService && (
          <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} className="bg-white rounded-3xl p-8 shadow-xl">
            <h2 className="font-['Playfair_Display'] text-3xl mb-8 text-center">Select Date & Time</h2>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              {/* Calendar */}
              <div>
                <h3 className="mb-4">Choose a Date</h3>
                <input
                  type="date"
                  value={selectedDate}
                  min={new Date().toISOString().split('T')[0]}
                  onChange={(e) => setSelectedDate(e.target.value)}
                  className="rounded-2xl border border-gray-200 p-4 w-full"
                />
              </div>

              {/* Time Slots */}
              <div>
                <h3 className="mb-4">Choose a Time</h3>
                <div className="grid grid-cols-2 gap-3">
                  {timeSlots.map((time) => (
                    <button
                      key={time}
                      onClick={() => setSelectedTime(time)}
                      className={`py-3 px-4 rounded-xl transition-all duration-300 ${
                        selectedTime === time
                          ? 'bg-[#d4a5a5] text-white shadow-lg'
                          : 'bg-[#f5e6e8] text-gray-700 hover:bg-[#d4a5a5]/20'
                      }`}
                    >
                      {time}
                    </button>
                  ))}
                </div>

                {/* Booking Summary */}
                {selectedDate && selectedTime && (
                  <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="mt-8 p-6 bg-gradient-to-br from-[#f5e6e8] to-[#faf8f7] rounded-2xl">
                    <h4 className="font-['Playfair_Display'] text-xl mb-4">Booking Summary</h4>
                    <div className="space-y-2 text-sm mb-6">
                      {(() => {
                        const selectedSvc = services.find(s => s.id === selectedService);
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
                                  <span><span className="text-gray-400 line-through mr-2">Rs.{selectedSvc.price}</span><span className="text-[#d4a5a5]">Rs.{selectedSvc.discountPrice}</span></span>
                                ) : (
                                  <span>Rs.{displayPrice}</span>
                                )}
                              </span>
                            </div>
                          </>
                        );
                      })()}
                    </div>
                    <button
                      onClick={handleBooking}
                      className="w-full bg-[#d4a5a5] hover:bg-[#c19595] text-white py-6 rounded-full shadow-lg"
                    >
                      Confirm Booking
                    </button>
                  </motion.div>
                )}
              </div>
            </div>
          </motion.div>
        )}
      </div>
    </div>
  );
}
