import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { FaTimes, FaRocket, FaStar } from "react-icons/fa";
import { Link } from "react-router-dom";

const AnnouncementBar: React.FC = () => {
  const [isVisible, setIsVisible] = useState(true);

  if (!isVisible) return null;

  return (
    <AnimatePresence>
      <motion.div
        initial={{ height: 0, opacity: 0 }}
        animate={{ height: "auto", opacity: 1 }}
        exit={{ height: 0, opacity: 0 }}
        className="fixed top-0 left-0 right-0 z-[60] bg-gradient-to-r from-teal-600 via-blue-600 to-cyan-600 text-white shadow-lg"
      >
        <div className="max-w-7xl mx-auto px-6 py-3 flex items-center justify-between gap-4">
          <div className="flex items-center gap-3 flex-1">
            <motion.div
              animate={{ rotate: [0, 360] }}
              transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
            >
              <FaRocket className="text-yellow-300 text-lg" />
            </motion.div>
            <p className="text-sm font-medium flex items-center gap-2 flex-wrap">
              <span className="hidden sm:inline">🎉</span>
              <span className="font-bold">NEW:</span>
              <span>AI-Powered Route Optimization now available!</span>
              <span className="hidden md:flex items-center gap-1 ml-2 px-2 py-0.5 bg-white/20 rounded-full text-xs">
                <FaStar className="text-yellow-300" />
                <span>Save up to 30% on fuel costs</span>
              </span>
            </p>
          </div>

          <div className="flex items-center gap-3">
            <Link to="/innovations">
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="px-4 py-1.5 bg-white text-blue-600 rounded-full text-sm font-semibold hover:bg-white/90 transition-all whitespace-nowrap"
              >
                Learn More →
              </motion.button>
            </Link>
            <button
              onClick={() => setIsVisible(false)}
              className="p-1 hover:bg-white/20 rounded transition-colors"
              aria-label="Close announcement"
            >
              <FaTimes className="text-sm" />
            </button>
          </div>
        </div>
      </motion.div>
    </AnimatePresence>
  );
};

export default AnnouncementBar;
