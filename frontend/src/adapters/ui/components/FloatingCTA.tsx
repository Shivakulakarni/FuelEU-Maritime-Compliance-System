import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import { FaRocket, FaTimes, FaPhone, FaEnvelope, FaComments } from "react-icons/fa";

const FloatingCTA: React.FC = () => {
  const [isVisible, setIsVisible] = useState(false);
  const [isExpanded, setIsExpanded] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      // Show after scrolling 300px
      setIsVisible(window.scrollY > 300);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.div
          initial={{ scale: 0, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          exit={{ scale: 0, opacity: 0 }}
          className="fixed bottom-24 left-6 z-40"
        >
          {/* Main Button */}
          <motion.button
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => setIsExpanded(!isExpanded)}
            className="w-14 h-14 rounded-full bg-gradient-to-br from-teal-500 to-blue-600 text-white shadow-2xl flex items-center justify-center relative overflow-hidden group"
          >
            <motion.div
              animate={{ rotate: 360 }}
              transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
              className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent"
            />
            {isExpanded ? (
              <FaTimes className="text-xl relative z-10" />
            ) : (
              <FaRocket className="text-xl relative z-10" />
            )}
            <span className="absolute -top-1 -right-1 w-3 h-3 bg-red-500 rounded-full animate-pulse"></span>
          </motion.button>

          {/* Expanded Menu */}
          <AnimatePresence>
            {isExpanded && (
              <motion.div
                initial={{ opacity: 0, y: 20, scale: 0.9 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: 20, scale: 0.9 }}
                transition={{ duration: 0.3 }}
                className="absolute bottom-16 left-0 w-64 bg-white dark:bg-slate-800 rounded-2xl shadow-2xl border border-gray-200 dark:border-slate-700 overflow-hidden"
              >
                <div className="p-4 bg-gradient-to-r from-teal-500 to-blue-600 text-white">
                  <h3 className="font-bold text-lg">Quick Actions</h3>
                  <p className="text-xs text-white/80 mt-1">How can we help you today?</p>
                </div>

                <div className="p-3 space-y-2">
                  <Link
                    to="/contact"
                    onClick={() => setIsExpanded(false)}
                    className="flex items-center gap-3 p-3 rounded-lg hover:bg-gray-100 dark:hover:bg-slate-700 transition-colors group"
                  >
                    <div className="w-10 h-10 rounded-full bg-gradient-to-br from-green-400 to-green-600 flex items-center justify-center text-white">
                      <FaPhone className="text-sm" />
                    </div>
                    <div className="flex-1">
                      <p className="font-semibold text-sm text-gray-900 dark:text-white group-hover:text-teal-600 dark:group-hover:text-teal-400">
                        Request a Call
                      </p>
                      <p className="text-xs text-gray-500 dark:text-gray-400">Talk to an expert</p>
                    </div>
                  </Link>

                  <Link
                    to="/contact"
                    onClick={() => setIsExpanded(false)}
                    className="flex items-center gap-3 p-3 rounded-lg hover:bg-gray-100 dark:hover:bg-slate-700 transition-colors group"
                  >
                    <div className="w-10 h-10 rounded-full bg-gradient-to-br from-blue-400 to-blue-600 flex items-center justify-center text-white">
                      <FaEnvelope className="text-sm" />
                    </div>
                    <div className="flex-1">
                      <p className="font-semibold text-sm text-gray-900 dark:text-white group-hover:text-teal-600 dark:group-hover:text-teal-400">
                        Email Us
                      </p>
                      <p className="text-xs text-gray-500 dark:text-gray-400">Get a detailed quote</p>
                    </div>
                  </Link>

                  <button
                    onClick={() => {
                      setIsExpanded(false);
                      // Trigger LiveChat (you can add dispatch here)
                    }}
                    className="w-full flex items-center gap-3 p-3 rounded-lg hover:bg-gray-100 dark:hover:bg-slate-700 transition-colors group"
                  >
                    <div className="w-10 h-10 rounded-full bg-gradient-to-br from-purple-400 to-purple-600 flex items-center justify-center text-white">
                      <FaComments className="text-sm" />
                    </div>
                    <div className="flex-1 text-left">
                      <p className="font-semibold text-sm text-gray-900 dark:text-white group-hover:text-teal-600 dark:group-hover:text-teal-400">
                        Live Chat
                      </p>
                      <p className="text-xs text-gray-500 dark:text-gray-400">Chat with AI assistant</p>
                    </div>
                  </button>
                </div>

                <div className="p-3 bg-gray-50 dark:bg-slate-900 border-t border-gray-200 dark:border-slate-700">
                  <Link
                    to="/contact"
                    onClick={() => setIsExpanded(false)}
                    className="block w-full px-4 py-2 bg-gradient-to-r from-teal-500 to-blue-600 text-white text-center rounded-lg font-semibold hover:from-teal-400 hover:to-blue-500 transition-all"
                  >
                    Get Started Now
                  </Link>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default FloatingCTA;
