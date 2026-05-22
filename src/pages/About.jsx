import { motion } from "framer-motion";
import { Sparkles, Heart, Award, Users, Globe, Leaf } from "lucide-react";

const values = [
  {
    icon: Heart,
    title: "Self-Love First",
    description:
      "We believe beauty starts from within. Our mission is to help you embrace and celebrate your unique radiance.",
  },
  {
    icon: Award,
    title: "Excellence",
    description:
      "Only the finest ingredients and expert craftsmanship go into every Voluré product and service.",
  },
  {
    icon: Users,
    title: "Inclusivity",
    description:
      "Beauty knows no boundaries. We create for everyone, celebrating diversity in all its forms.",
  },
  {
    icon: Globe,
    title: "Sustainability",
    description:
      "Luxury shouldn't cost the earth. We're committed to eco-friendly practices and ethical sourcing.",
  },
  {
    icon: Leaf,
    title: "Clean Beauty",
    description:
      "Pure, safe, and effective formulations free from harmful chemicals and toxins.",
  },
  {
    icon: Sparkles,
    title: "Innovation",
    description:
      "Pioneering beauty technology meets time-honored traditions for transformative results.",
  },
];

const milestones = [
  { year: "2018", title: "Founded", description: "Voluré was born from a vision to redefine luxury beauty" },
  { year: "2019", title: "First Collection", description: "Launched our signature skincare line to critical acclaim" },
  { year: "2021", title: "Spa Expansion", description: "Opened our first luxury spa and wellness center" },
  { year: "2023", title: "Global Reach", description: "Expanded to 15 locations worldwide" },
  { year: "2025", title: "Innovation Award", description: "Recognized for breakthrough clean beauty formulations" },
];

const team = [
  {
    name: "Isabella Laurent",
    role: "Founder & CEO",
    image:
      "https://images.unsplash.com/photo-1640876305588-dbdab5869200?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080",
  },
  {
    name: "Sophie Chen",
    role: "Head of Product Development",
    image:
      "https://images.unsplash.com/photo-1612833833572-4f2709907bc4?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080",
  },
  {
    name: "Emma Rodriguez",
    role: "Director of Spa Services",
    image:
      "https://images.unsplash.com/photo-1753161023962-665967602405?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080",
  },
];

export default function AboutPage() {
  return (
    <div className="min-h-screen pt-32 pb-24">
      {/* Hero Section */}
      <section className="px-6 mb-24">
        <div className="max-w-7xl mx-auto text-center">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="mb-16">
            <div className="inline-flex items-center gap-2 px-6 py-2 bg-[#f5e6e8] rounded-full mb-6">
              <Sparkles className="w-4 h-4" style={{ color: "#d4a5a5" }} />
              <span className="text-sm" style={{ color: "#d4a5a5" }}>
                Our Story
              </span>
            </div>
            <h1 className="font-['Playfair_Display'] text-5xl md:text-7xl mb-6">
              Redefining Modern Luxury
            </h1>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
              Voluré was created from a simple belief: that luxury beauty should be an experience of self-love, confidence,
              and empowerment. We craft every product and curate every service to celebrate your unique radiance.
            </p>
          </motion.div>

          {/* Hero Image */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="relative aspect-[21/9] rounded-3xl overflow-hidden shadow-2xl"
          >
            <img
              src="https://images.unsplash.com/photo-1716893933701-73d59789bba7?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080"
              alt="Voluré Spa"
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/30 to-transparent" />
          </motion.div>
        </div>
      </section>

      {/* Values Section */}
      <section className="px-6 mb-24 bg-gradient-to-b from-white to-[#faf8f7] py-24">
        <div className="max-w-7xl mx-auto text-center mb-16">
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
            <h2 className="font-['Playfair_Display'] text-4xl md:text-6xl mb-4">Our Values</h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              The principles that guide everything we create and every experience we deliver
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mt-12">
            {values.map((value, index) => {
              const Icon = value.icon;
              return (
                <motion.div
                  key={value.title}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                  whileHover={{ y: -5 }}
                  className="bg-white rounded-2xl p-8 shadow-sm hover:shadow-xl transition-all duration-300"
                >
                  <div className="w-14 h-14 rounded-full bg-gradient-to-br from-[#f5e6e8] to-[#d4a5a5]/30 flex items-center justify-center mb-6">
                    <Icon className="w-7 h-7" style={{ color: "#d4a5a5" }} />
                  </div>
                  <h3 className="font-['Playfair_Display'] text-2xl mb-3">{value.title}</h3>
                  <p className="text-gray-600 leading-relaxed">{value.description}</p>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Timeline Section */}
      <section className="px-6 mb-24">
        <div className="max-w-5xl mx-auto relative">
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="text-center mb-16">
            <h2 className="font-['Playfair_Display'] text-4xl md:text-6xl mb-4">Our Journey</h2>
            <p className="text-lg text-gray-600">Milestones that shaped the Voluré experience</p>
          </motion.div>

          <div className="absolute left-1/2 transform -translate-x-1/2 h-full w-px bg-gradient-to-b from-[#d4a5a5] to-transparent" />

          <div className="space-y-16">
            {milestones.map((milestone, index) => (
              <motion.div
                key={milestone.year}
                initial={{ opacity: 0, x: index % 2 === 0 ? -30 : 30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className={`flex items-center gap-8 ${index % 2 === 0 ? "flex-row" : "flex-row-reverse"}`}
              >
                <div className={`flex-1 ${index % 2 === 0 ? "text-right" : "text-left"}`}>
                  <div className="inline-block bg-white rounded-2xl p-6 shadow-lg hover:shadow-xl transition-shadow">
                    <p className="font-['Playfair_Display'] text-3xl mb-2" style={{ color: "#d4a5a5" }}>
                      {milestone.year}
                    </p>
                    <h3 className="text-xl mb-2">{milestone.title}</h3>
                    <p className="text-gray-600 text-sm">{milestone.description}</p>
                  </div>
                </div>
                <div className="relative z-10">
                  <div className="w-4 h-4 rounded-full bg-[#d4a5a5] ring-4 ring-white shadow-lg" />
                </div>
                <div className="flex-1" />
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Team Section */}
      <section className="px-6 mb-24 bg-gradient-to-b from-[#faf8f7] to-white py-24">
        <div className="max-w-7xl mx-auto text-center mb-16">
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
            <h2 className="font-['Playfair_Display'] text-4xl md:text-6xl mb-4">Meet Our Founders</h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              The visionaries behind Voluré's commitment to excellence
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-12 mt-12">
            {team.map((member, index) => (
              <motion.div
                key={member.name}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.15 }}
                whileHover={{ y: -10 }}
                className="group"
              >
                <div className="relative aspect-[3/4] rounded-3xl overflow-hidden mb-6 shadow-lg">
                  <img
                    src={member.image}
                    alt={member.name}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                </div>
                <div className="text-center">
                  <h3 className="font-['Playfair_Display'] text-2xl mb-2">{member.name}</h3>
                  <p className="text-gray-600">{member.role}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="px-6">
        <div className="max-w-4xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="bg-gradient-to-br from-[#c9b8d3] via-[#d4a5a5] to-[#f5e6e8] rounded-3xl p-12 text-center text-white"
          >
            <h2 className="font-['Playfair_Display'] text-4xl md:text-5xl mb-4">Join the Voluré Family</h2>
            <p className="text-xl mb-8 text-white/90">Experience luxury beauty that celebrates you</p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <button className="px-8 py-4 bg-white text-black rounded-full hover:bg-white/90 transition-colors shadow-xl">
                Explore Collections
              </button>
              <button className="px-8 py-4 border-2 border-white text-white bg-transparent rounded-full hover:bg-white hover:text-black transition-colors">
                Book Experience
              </button>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
