import React from "react";
import { motion } from "framer-motion";
import { FaShieldAlt, FaAward, FaCertificate, FaCheckCircle, FaGlobe, FaUserShield } from "react-icons/fa";

const badges = [
  { icon: <FaShieldAlt />, text: "ISO 9001:2015", color: "from-blue-500 to-blue-600" },
  { icon: <FaCertificate />, text: "IMO Certified", color: "from-teal-500 to-teal-600" },
  { icon: <FaAward />, text: "Industry Leader 2024", color: "from-yellow-500 to-yellow-600" },
  { icon: <FaCheckCircle />, text: "100% Compliance", color: "from-green-500 to-green-600" },
  { icon: <FaGlobe />, text: "Global Coverage", color: "from-cyan-500 to-cyan-600" },
  { icon: <FaUserShield />, text: "GDPR Compliant", color: "from-purple-500 to-purple-600" },
];

const TrustBadges: React.FC = () => {
  return (
    <section className="py-12 bg-gradient-to-r from-gray-50 to-blue-50 dark:from-slate-900 dark:to-slate-800 border-y border-gray-200 dark:border-slate-700">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-8">
          <p className="text-sm font-semibold text-gray-600 dark:text-gray-400 uppercase tracking-wider">
            Trusted by Industry Leaders
          </p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6">
          {badges.map((badge, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              whileHover={{ scale: 1.05, y: -5 }}
              className="flex flex-col items-center gap-3 p-4 bg-white dark:bg-slate-800 rounded-xl shadow-lg border border-gray-200 dark:border-slate-700 group cursor-pointer"
            >
              <div className={`w-12 h-12 rounded-full bg-gradient-to-br ${badge.color} flex items-center justify-center text-white text-xl group-hover:shadow-xl transition-all`}>
                {badge.icon}
              </div>
              <p className="text-xs font-semibold text-gray-700 dark:text-gray-300 text-center leading-tight">
                {badge.text}
              </p>
            </motion.div>
          ))}
        </div>

        <div className="mt-8 text-center">
          <p className="text-sm text-gray-600 dark:text-gray-400">
            Certified and recognized by leading maritime organizations worldwide
          </p>
        </div>
      </div>
    </section>
  );
};

export default TrustBadges;
