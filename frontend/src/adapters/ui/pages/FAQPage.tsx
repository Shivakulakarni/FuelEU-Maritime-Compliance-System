import React from "react";
import { FaQuestionCircle } from "react-icons/fa";
import FAQ from "../components/FAQ";

const FAQPage: React.FC = () => {
  return (
    <div className="min-h-screen bg-gradient-to-b from-[#0a1628] via-[#0f1e33] to-[#0a1628] text-white">
      {/* Header Section */}
      <section className="pt-12 pb-16 px-6 text-center">
        <div className="max-w-4xl mx-auto">
          <div className="flex justify-center mb-6">
            <div className="p-4 bg-gradient-to-r from-teal-500 to-blue-500 rounded-full">
              <FaQuestionCircle className="text-5xl text-white" />
            </div>
          </div>
          <h1 className="text-5xl font-bold mb-6 bg-gradient-to-r from-teal-400 to-blue-400 bg-clip-text text-transparent">
            Frequently Asked Questions
          </h1>
          <p className="text-xl text-gray-300 max-w-2xl mx-auto">
            Find answers to common questions about FuelEU Maritime Compliance, our platform, and how we can help your fleet achieve sustainability goals.
          </p>
        </div>
      </section>

      {/* FAQ Component */}
      <FAQ />

      {/* Still Have Questions Section */}
      <section className="py-16 px-6 bg-gradient-to-r from-teal-900/20 to-blue-900/20">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl font-bold mb-4">Still Have Questions?</h2>
          <p className="text-gray-300 mb-8">
            Our team is here to help you navigate FuelEU Maritime regulations and optimize your compliance strategy.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a
              href="/contact"
              className="px-8 py-4 bg-gradient-to-r from-teal-500 to-blue-500 hover:from-teal-600 hover:to-blue-600 rounded-xl font-semibold transition-all duration-300 shadow-lg hover:shadow-teal-500/50"
            >
              Contact Support
            </a>
            <a
              href="mailto:info@varunamarine.eu"
              className="px-8 py-4 bg-white/10 hover:bg-white/20 border border-white/30 rounded-xl font-semibold transition-all duration-300"
            >
              Email Us
            </a>
          </div>
          <div className="mt-8 pt-8 border-t border-white/10">
            <p className="text-gray-400 mb-2">📞 Phone: +31 107 640 935</p>
            <p className="text-gray-400">⏰ 24/7 Support Available</p>
          </div>
        </div>
      </section>
    </div>
  );
};

export default FAQPage;
