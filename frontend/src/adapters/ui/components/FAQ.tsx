import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { FaPlus, FaMinus, FaQuestionCircle } from "react-icons/fa";

interface FAQItem {
  question: string;
  answer: string;
  category: string;
}

const faqData: FAQItem[] = [
  {
    question: "What is FuelEU Maritime compliance?",
    answer: "FuelEU Maritime is an EU regulation aimed at reducing greenhouse gas emissions from ships by promoting the use of renewable and low-carbon fuels. Our platform helps you monitor, report, and optimize your compliance with these standards.",
    category: "Compliance"
  },
  {
    question: "How does AI route optimization work?",
    answer: "Our AI algorithms analyze weather patterns, ocean currents, fuel consumption data, and historical performance to suggest the most efficient routes. This can reduce fuel consumption by up to 30% while maintaining schedule reliability.",
    category: "Technology"
  },
  {
    question: "What types of vessels do you support?",
    answer: "We support all vessel types including container ships, bulk carriers, tankers, RoRo vessels, cruise ships, and specialized maritime equipment. Our platform is scalable from single vessels to entire fleets.",
    category: "Platform"
  },
  {
    question: "How quickly can we get started?",
    answer: "Implementation typically takes 2-4 weeks depending on fleet size. This includes system integration, crew training, and initial data migration. We offer 24/7 support during onboarding.",
    category: "Getting Started"
  },
  {
    question: "Is your platform compliant with IMO regulations?",
    answer: "Yes, our platform is fully compliant with IMO DCS, EU MRV, FuelEU Maritime, CII ratings, and SEEMP Part III requirements. We continuously update our system to match evolving regulations.",
    category: "Compliance"
  },
  {
    question: "What kind of ROI can we expect?",
    answer: "Most clients see 15-30% fuel cost savings within the first year, with additional benefits from reduced emissions penalties, optimized route planning, and improved operational efficiency. Average payback period is 6-9 months.",
    category: "Business"
  },
  {
    question: "Do you offer API integration?",
    answer: "Yes, we provide REST APIs and webhooks for seamless integration with your existing fleet management systems, ERP software, and third-party maritime services. Full API documentation is available.",
    category: "Technology"
  },
  {
    question: "What about data security and privacy?",
    answer: "We use enterprise-grade encryption (AES-256), are GDPR compliant, ISO 27001 certified, and host data in secure EU data centers. All data is backed up daily with 99.9% uptime SLA.",
    category: "Security"
  }
];

const FAQ: React.FC = () => {
  const [openIndex, setOpenIndex] = useState<number | null>(null);
  const [selectedCategory, setSelectedCategory] = useState<string>("All");

  const categories = ["All", ...Array.from(new Set(faqData.map(item => item.category)))];
  
  const filteredFAQs = selectedCategory === "All" 
    ? faqData 
    : faqData.filter(item => item.category === selectedCategory);

  return (
    <section className="py-20 px-6 bg-gradient-to-b from-gray-50 to-white dark:from-slate-900 dark:to-gray-900">
      <div className="max-w-4xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-teal-100 dark:bg-teal-900/30 rounded-full mb-4">
            <FaQuestionCircle className="text-teal-600 dark:text-teal-400" />
            <span className="text-sm font-semibold text-teal-600 dark:text-teal-400">FAQ</span>
          </div>
          <h2 className="text-4xl font-bold text-gray-900 dark:text-white mb-4">
            Frequently Asked <span className="text-teal-600 dark:text-teal-400">Questions</span>
          </h2>
          <p className="text-lg text-gray-600 dark:text-gray-400">
            Everything you need to know about our maritime solutions
          </p>
        </motion.div>

        {/* Category Filter */}
        <div className="flex flex-wrap justify-center gap-3 mb-10">
          {categories.map((category) => (
            <motion.button
              key={category}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => setSelectedCategory(category)}
              className={`px-4 py-2 rounded-full text-sm font-medium transition-all ${
                selectedCategory === category
                  ? "bg-gradient-to-r from-teal-500 to-blue-600 text-white shadow-lg"
                  : "bg-gray-200 dark:bg-slate-800 text-gray-700 dark:text-gray-300 hover:bg-gray-300 dark:hover:bg-slate-700"
              }`}
            >
              {category}
            </motion.button>
          ))}
        </div>

        {/* FAQ Items */}
        <div className="space-y-4">
          {filteredFAQs.map((item, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="bg-white dark:bg-slate-800 rounded-xl shadow-lg border border-gray-200 dark:border-slate-700 overflow-hidden"
            >
              <button
                onClick={() => setOpenIndex(openIndex === index ? null : index)}
                className="w-full p-6 flex items-center justify-between gap-4 text-left hover:bg-gray-50 dark:hover:bg-slate-700/50 transition-colors"
              >
                <div className="flex-1">
                  <div className="flex items-center gap-3 mb-1">
                    <span className="px-2 py-1 bg-teal-100 dark:bg-teal-900/30 text-teal-600 dark:text-teal-400 text-xs font-semibold rounded">
                      {item.category}
                    </span>
                  </div>
                  <h3 className="text-lg font-semibold text-gray-900 dark:text-white">
                    {item.question}
                  </h3>
                </div>
                <motion.div
                  animate={{ rotate: openIndex === index ? 180 : 0 }}
                  transition={{ duration: 0.3 }}
                  className="w-8 h-8 rounded-full bg-teal-100 dark:bg-teal-900/30 flex items-center justify-center flex-shrink-0"
                >
                  {openIndex === index ? (
                    <FaMinus className="text-teal-600 dark:text-teal-400" />
                  ) : (
                    <FaPlus className="text-teal-600 dark:text-teal-400" />
                  )}
                </motion.div>
              </button>

              <AnimatePresence>
                {openIndex === index && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.3 }}
                    className="overflow-hidden"
                  >
                    <div className="px-6 pb-6 pt-2">
                      <div className="w-12 h-1 bg-gradient-to-r from-teal-500 to-blue-600 rounded-full mb-4"></div>
                      <p className="text-gray-600 dark:text-gray-400 leading-relaxed">
                        {item.answer}
                      </p>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          ))}
        </div>

        {/* CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="mt-12 text-center p-8 bg-gradient-to-r from-teal-500 to-blue-600 rounded-2xl shadow-2xl"
        >
          <h3 className="text-2xl font-bold text-white mb-3">
            Still have questions?
          </h3>
          <p className="text-white/90 mb-6">
            Our team of maritime experts is here to help you 24/7
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="px-6 py-3 bg-white text-teal-600 rounded-lg font-semibold hover:bg-gray-100 transition-all"
            >
              Contact Support
            </motion.button>
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="px-6 py-3 bg-white/20 text-white border-2 border-white rounded-lg font-semibold hover:bg-white/30 transition-all"
            >
              Schedule a Demo
            </motion.button>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default FAQ;
