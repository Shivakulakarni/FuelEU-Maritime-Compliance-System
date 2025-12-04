import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";

const PageLoader: React.FC = () => {
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    // Hide loader after 2 seconds
    const timer = setTimeout(() => {
      setIsLoading(false);
    }, 2000);

    return () => clearTimeout(timer);
  }, []);

  return (
    <AnimatePresence>
      {isLoading && (
        <motion.div
          initial={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.5 }}
          className="fixed inset-0 z-[9999] flex items-center justify-center bg-gradient-to-br from-[#020b1a] to-[#031124]"
        >
          {/* Animated green boxes */}
          <div className="relative">
            {/* Center large box */}
            <motion.div
              initial={{ scale: 0, rotate: 0 }}
              animate={{ 
                scale: [0, 1.2, 1],
                rotate: [0, 180, 360],
              }}
              transition={{ 
                duration: 1.5,
                times: [0, 0.6, 1],
                repeat: Infinity,
                repeatDelay: 0.2
              }}
              className="w-24 h-24 bg-gradient-to-br from-green-400 to-emerald-500 rounded-2xl shadow-2xl shadow-green-500/50"
            />

            {/* Orbiting small boxes */}
            {[0, 1, 2, 3].map((index) => (
              <motion.div
                key={index}
                initial={{ scale: 0 }}
                animate={{
                  scale: [0, 1, 0],
                  rotate: 360,
                  x: [0, Math.cos(index * Math.PI / 2) * 80, 0],
                  y: [0, Math.sin(index * Math.PI / 2) * 80, 0],
                }}
                transition={{
                  duration: 2,
                  repeat: Infinity,
                  delay: index * 0.2,
                  ease: "easeInOut"
                }}
                className="absolute top-1/2 left-1/2 w-6 h-6 bg-gradient-to-br from-green-300 to-teal-400 rounded-lg shadow-lg"
                style={{ marginLeft: '-12px', marginTop: '-12px' }}
              />
            ))}

            {/* Pulsing glow effect */}
            <motion.div
              animate={{
                scale: [1, 1.5, 1],
                opacity: [0.3, 0.6, 0.3],
              }}
              transition={{
                duration: 2,
                repeat: Infinity,
                ease: "easeInOut"
              }}
              className="absolute inset-0 bg-green-400 blur-3xl rounded-full"
            />
          </div>

          {/* Loading text */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5 }}
            className="absolute bottom-1/3 text-center"
          >
            <h2 className="text-2xl font-bold text-green-400 mb-2">Loading...</h2>
            <motion.div
              animate={{ width: ["0%", "100%"] }}
              transition={{ duration: 1.8, ease: "easeInOut" }}
              className="h-1 bg-gradient-to-r from-green-400 to-teal-400 rounded-full mx-auto"
              style={{ width: '200px' }}
            />
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default PageLoader;
