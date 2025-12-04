import React from "react";
import { motion } from "framer-motion";
import { FaCheck, FaTimes, FaStar } from "react-icons/fa";

interface Plan {
  name: string;
  price: string;
  description: string;
  features: Array<{ text: string; included: boolean }>;
  highlighted?: boolean;
  badge?: string;
}

const plans: Plan[] = [
  {
    name: "Starter",
    price: "€499",
    description: "Perfect for small fleets",
    features: [
      { text: "Up to 5 vessels", included: true },
      { text: "Basic route optimization", included: true },
      { text: "Compliance monitoring", included: true },
      { text: "Email support", included: true },
      { text: "Advanced analytics", included: false },
      { text: "API access", included: false },
      { text: "Dedicated account manager", included: false },
    ],
  },
  {
    name: "Professional",
    price: "€1,499",
    description: "Most popular choice",
    highlighted: true,
    badge: "BEST VALUE",
    features: [
      { text: "Up to 20 vessels", included: true },
      { text: "Advanced route optimization", included: true },
      { text: "Real-time compliance tracking", included: true },
      { text: "Priority support 24/7", included: true },
      { text: "Advanced analytics & insights", included: true },
      { text: "API access", included: true },
      { text: "Dedicated account manager", included: false },
    ],
  },
  {
    name: "Enterprise",
    price: "Custom",
    description: "For large organizations",
    features: [
      { text: "Unlimited vessels", included: true },
      { text: "AI-powered optimization", included: true },
      { text: "Full compliance suite", included: true },
      { text: "Premium support 24/7", included: true },
      { text: "Custom analytics dashboard", included: true },
      { text: "Full API & integrations", included: true },
      { text: "Dedicated account manager", included: true },
    ],
  },
];

const ComparisonTable: React.FC = () => {
  return (
    <section className="py-20 px-6 bg-gradient-to-b from-white to-gray-50 dark:from-gray-900 dark:to-slate-900">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl font-bold text-gray-900 dark:text-white mb-4">
            Choose Your <span className="text-teal-600 dark:text-teal-400">Perfect Plan</span>
          </h2>
          <p className="text-lg text-gray-600 dark:text-gray-400 max-w-2xl mx-auto">
            Flexible pricing tailored to your fleet size and needs. All plans include our core features.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-8">
          {plans.map((plan, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.15 }}
              whileHover={{ y: -10, boxShadow: "0 25px 50px rgba(20,184,166,0.3)" }}
              className={`relative rounded-2xl p-8 ${
                plan.highlighted
                  ? "bg-gradient-to-br from-teal-500 to-blue-600 text-white shadow-2xl border-4 border-yellow-400 scale-105"
                  : "bg-white dark:bg-slate-800 border-2 border-gray-200 dark:border-slate-700"
              }`}
            >
              {plan.badge && (
                <div className="absolute -top-4 left-1/2 transform -translate-x-1/2 px-4 py-1 bg-yellow-400 text-gray-900 text-xs font-bold rounded-full flex items-center gap-1 shadow-lg">
                  <FaStar className="text-xs" />
                  {plan.badge}
                </div>
              )}

              <div className="text-center mb-6">
                <h3 className={`text-2xl font-bold mb-2 ${plan.highlighted ? "text-white" : "text-gray-900 dark:text-white"}`}>
                  {plan.name}
                </h3>
                <p className={`text-sm mb-4 ${plan.highlighted ? "text-white/80" : "text-gray-600 dark:text-gray-400"}`}>
                  {plan.description}
                </p>
                <div className="mb-4">
                  <span className={`text-5xl font-extrabold ${plan.highlighted ? "text-white" : "text-teal-600 dark:text-teal-400"}`}>
                    {plan.price}
                  </span>
                  {plan.price !== "Custom" && (
                    <span className={`text-sm ml-2 ${plan.highlighted ? "text-white/80" : "text-gray-500 dark:text-gray-400"}`}>
                      /month
                    </span>
                  )}
                </div>
              </div>

              <ul className="space-y-4 mb-8">
                {plan.features.map((feature, idx) => (
                  <li key={idx} className="flex items-start gap-3">
                    <div className={`w-5 h-5 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5 ${
                      feature.included
                        ? plan.highlighted
                          ? "bg-white/20"
                          : "bg-teal-100 dark:bg-teal-900"
                        : "bg-gray-200 dark:bg-slate-700"
                    }`}>
                      {feature.included ? (
                        <FaCheck className={`text-xs ${plan.highlighted ? "text-white" : "text-teal-600 dark:text-teal-400"}`} />
                      ) : (
                        <FaTimes className="text-xs text-gray-400 dark:text-gray-600" />
                      )}
                    </div>
                    <span className={`text-sm ${
                      feature.included
                        ? plan.highlighted
                          ? "text-white"
                          : "text-gray-700 dark:text-gray-300"
                        : "text-gray-400 dark:text-gray-600 line-through"
                    }`}>
                      {feature.text}
                    </span>
                  </li>
                ))}
              </ul>

              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className={`w-full py-3 rounded-xl font-semibold transition-all ${
                  plan.highlighted
                    ? "bg-white text-teal-600 hover:bg-gray-100 shadow-lg"
                    : "bg-gradient-to-r from-teal-500 to-blue-600 text-white hover:from-teal-400 hover:to-blue-500 shadow-md"
                }`}
              >
                Get Started
              </motion.button>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.5 }}
          className="mt-12 text-center"
        >
          <p className="text-gray-600 dark:text-gray-400 mb-4">
            Need a custom solution? <span className="font-semibold text-teal-600 dark:text-teal-400">Contact our sales team</span>
          </p>
          <div className="flex justify-center gap-4 text-sm">
            <div className="flex items-center gap-2 text-gray-500 dark:text-gray-400">
              <FaCheck className="text-green-500" />
              <span>No credit card required</span>
            </div>
            <div className="flex items-center gap-2 text-gray-500 dark:text-gray-400">
              <FaCheck className="text-green-500" />
              <span>14-day free trial</span>
            </div>
            <div className="flex items-center gap-2 text-gray-500 dark:text-gray-400">
              <FaCheck className="text-green-500" />
              <span>Cancel anytime</span>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default ComparisonTable;
