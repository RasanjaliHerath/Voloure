import { motion } from "framer-motion";

const faqs = [
  {
    question: "Do you offer home delivery?",
    answer:
      "Yes! Swigo offers fast and reliable delivery through our official website and popular delivery partners like UberEats and PickMe Food.",
  },
  {
    question: "Can I make a table reservation online?",
    answer:
      "Absolutely. You can reserve a table directly through our website or by calling your nearest Swigo branch. Walk-ins are always welcome too!",
  },
  {
    question: "Do you cater for events and parties?",
    answer:
      "Yes, Swigo provides custom catering packages for birthdays, corporate meetings, and private events. Contact us for personalized menus and pricing.",
  },
  {
    question: "What are your restaurant opening hours?",
    answer:
      "Our branches are open from 10 AM to 11 PM every day. Some locations may have extended weekend hours — check our branch info for details.",
  },
  {
    question: "Do you offer vegetarian or vegan options?",
    answer:
      "Of course! Swigo’s menu includes a wide variety of vegetarian and vegan-friendly dishes, from hearty veggie burgers to refreshing salads.",
  },
  {
    question: "How can I join the Swigo rewards program?",
    answer:
      "Sign up on our website or in-store to start earning points on every order. Enjoy exclusive discounts, birthday treats, and early access to new items!",
  },
];

const FAQSection = () => (
  <section className="py-20 bg-gradient-to-b from-amber-50 to-white">
    <div className="container mx-auto px-4 sm:px-6 lg:px-8">
      {/* Section Header */}
      <motion.div
        className="text-center mb-16"
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        viewport={{ once: true }}
      >
        <h2 className="text-3xl lg:text-4xl font-bold text-amber-600 mb-4">
          Frequently Asked Questions
        </h2>
        <p className="text-lg text-gray-600 max-w-2xl mx-auto leading-relaxed">
          Got questions about Swigo? We’ve got all the tasty answers below.
        </p>
      </motion.div>

      {/* FAQs Grid */}
      <div className="max-w-5xl mx-auto">
        <div className="grid md:grid-cols-2 gap-8">
          {faqs.map((faq, index) => (
            <motion.div
              key={index}
              className="bg-white rounded-3xl p-8 shadow-lg hover:shadow-2xl transition-shadow duration-500 border border-amber-100"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              viewport={{ once: true }}
            >
              <h4 className="text-lg font-semibold text-gray-800 mb-3">
                {faq.question}
              </h4>
              <p className="text-gray-600 leading-relaxed">{faq.answer}</p>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Bottom Note */}
      <motion.div
        className="text-center mt-16"
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        transition={{ duration: 0.8, delay: 0.3 }}
        viewport={{ once: true }}
      >
       <p className="text-gray-700">
  Still need help?{" "}
  <a
    href="https://wa.me/94771234567"
    target="_blank"
    rel="noopener noreferrer"
    className="text-amber-600 font-semibold hover:underline"
  >
    Contact our support team
  </a>{" "}
  — we’re happy to assist you!
</p>

      </motion.div>
    </div>
  </section>
);

export default FAQSection;
