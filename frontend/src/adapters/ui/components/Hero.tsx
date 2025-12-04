import React from "react";
import { motion } from "framer-motion";
import heroShip from "../assets/images/hero-ship.png";

const Hero: React.FC = () => {
  return (
    <section
      id="home"
      className="relative h-screen flex items-center justify-center text-center bg-gradient-to-b from-[#001f3f] to-[#003a5c] overflow-hidden"
    >
      {/* Animated water particles */}
      <div className="absolute inset-0 bg-[url('../assets/images/waves.png')] bg-cover opacity-30 animate-wave-slow"></div>

      <motion.div
        initial={{ opacity: 0, y: -50 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1 }}
        className="z-10 px-4"
      >
        <h1 className="text-5xl md:text-6xl font-bold text-teal-300 mb-4">
          Transforming the Future of Marine Engineering
        </h1>
        <p className="text-gray-300 text-lg md:text-xl mb-8">
          Smart, sustainable, high-performance marine solutions.
        </p>
        <div className="flex justify-center gap-4">
          <button className="px-6 py-3 bg-teal-400 hover:bg-teal-500 rounded-lg shadow-lg text-white transition-all">
            Explore Our Solutions
          </button>
          <button className="px-6 py-3 border border-teal-400 hover:bg-teal-400 hover:text-white rounded-lg text-teal-400 transition-all">
            Watch Demo
          </button>
        </div>
      </motion.div>

      {/* 3D Ship/Submarine */}
      <motion.img
        src={heroShip}
        alt="3D Ship"
        className="absolute bottom-0 w-96 md:w-[500px] animate-bob"
        initial={{ y: 50, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 2, repeat: Infinity, repeatType: "reverse" }}
      />
    </section>
  );
};

export default Hero;
