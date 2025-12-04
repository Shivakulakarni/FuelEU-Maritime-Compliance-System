import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { FaShip, FaSatellite, FaWater, FaCogs, FaCompass, FaGlobe, FaRocket, FaAward, FaUsers, FaChartLine } from "react-icons/fa";
import TrustBadges from "../components/TrustBadges";
import ComparisonTable from "../components/ComparisonTable";

// Animated Counter Hook
const useCounter = (end: number, duration: number = 2000) => {
  const [count, setCount] = useState(0);
  const [hasStarted, setHasStarted] = useState(false);

  useEffect(() => {
    if (!hasStarted) return;
    let startTime: number;
    let animationFrame: number;

    const animate = (currentTime: number) => {
      if (!startTime) startTime = currentTime;
      const progress = (currentTime - startTime) / duration;

      if (progress < 1) {
        setCount(Math.floor(end * progress));
        animationFrame = requestAnimationFrame(animate);
      } else {
        setCount(end);
      }
    };

    animationFrame = requestAnimationFrame(animate);
    return () => cancelAnimationFrame(animationFrame);
  }, [end, duration, hasStarted]);

  return { count, start: () => setHasStarted(true) };
};

// Animated Stat Component
const AnimatedStat: React.FC<{ number: string; label: string; icon: React.ReactNode }> = ({ number, label, icon }) => {
  const numericValue = parseInt(number.replace(/[^0-9]/g, ''));
  const { count, start } = useCounter(numericValue);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          start();
        }
      },
      { threshold: 0.3 }
    );

    const element = document.getElementById(`stat-${label}`);
    if (element) observer.observe(element);

    return () => observer.disconnect();
  }, [start, label]);

  const formattedNumber = number.includes('+') ? `${count}+` : number.includes('M') ? `${count}M` : count.toString();

  return (
    <motion.div
      id={`stat-${label}`}
      initial={{ opacity: 0, y: 30 }}
      animate={isVisible ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.6 }}
      whileHover={{ scale: 1.08, boxShadow: "0 10px 40px rgba(20,184,166,0.3)" }}
      className="p-8 text-center bg-gradient-to-br from-teal-500/10 to-blue-500/10 rounded-2xl border border-teal-500/40 backdrop-blur-sm relative overflow-hidden group"
    >
      <div className="absolute inset-0 bg-gradient-to-r from-teal-500/0 via-teal-500/20 to-teal-500/0 translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-1000"></div>
      <div className="text-teal-400 text-4xl mb-3 opacity-50">{icon}</div>
      <h3 className="text-5xl font-bold text-teal-400 mb-2">{formattedNumber}</h3>
      <p className="text-lg text-gray-300">{label}</p>
    </motion.div>
  );
};

const LandingPage = () => {
  return (
    <div className="w-full overflow-hidden bg-[#020b1a] text-white relative">

      {/* ============ HERO SECTION ============= */}
      <section className="relative h-[95vh] flex items-center justify-center text-center px-6 overflow-hidden">
        {/* Animated background */}
        <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1507525428034-b723cf961d3e')] bg-cover bg-center opacity-20"></div>
        <div className="absolute inset-0 bg-gradient-to-b from-[#020b1a] via-transparent to-[#020b1a]"></div>

        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.4 }}
          className="relative z-20 max-w-4xl"
        >
          <motion.div
            animate={{
              boxShadow: [
                "0 0 20px rgba(20,184,166,0.3)",
                "0 0 60px rgba(20,184,166,0.6)",
                "0 0 20px rgba(20,184,166,0.3)",
              ],
            }}
            transition={{ duration: 3, repeat: Infinity }}
            className="inline-block mb-6 px-6 py-2 rounded-full bg-teal-500/20 border border-teal-500/50"
          >
            <span className="text-teal-400 font-semibold">🚀 Industry Leading Technology</span>
          </motion.div>

          <h1 className="text-5xl md:text-7xl font-extrabold bg-gradient-to-r from-teal-400 via-blue-400 to-cyan-400 bg-clip-text text-transparent drop-shadow-lg">
            Transforming the Future of Marine Engineering
          </h1>
          <p className="mt-6 text-lg md:text-xl text-gray-300 max-w-2xl mx-auto">
            Smart, sustainable, high-performance marine solutions powered by next-gen AI technology. Join 500+ vessels optimizing operations worldwide.
          </p>
          <div className="mt-10 flex justify-center gap-6 flex-wrap">
            <Link to="/routes">
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="px-8 py-4 rounded-xl bg-gradient-to-r from-teal-500 to-blue-500 hover:from-teal-400 hover:to-blue-400 text-white font-semibold shadow-lg shadow-teal-400/40 transition-all"
              >
                Explore Our Solutions →
              </motion.button>
            </Link>
            <Link to="/projects">
              <motion.button
                whileHover={{ scale: 1.05, borderColor: "rgb(20,184,166)" }}
                whileTap={{ scale: 0.95 }}
                className="px-8 py-4 border-2 border-teal-500/50 rounded-xl hover:bg-teal-500/20 transition-all backdrop-blur-sm"
              >
                View Projects
              </motion.button>
            </Link>
          </div>

          {/* Trust badges */}
          <div className="mt-16 flex justify-center items-center gap-8 text-sm text-gray-400">
            <div className="flex items-center gap-2">
              <FaAward className="text-teal-400" />
              <span>ISO Certified</span>
            </div>
            <div className="flex items-center gap-2">
              <FaShip className="text-teal-400" />
              <span>500+ Vessels</span>
            </div>
            <div className="flex items-center gap-2">
              <FaGlobe className="text-teal-400" />
              <span>Global Coverage</span>
            </div>
          </div>
        </motion.div>
      </section>

      {/* ============ TRUST BADGES ============= */}
      <TrustBadges />

      {/* ============ SERVICES SECTION WITH ENHANCED ANIMATIONS ============= */}
      <section id="services" className="py-24 px-10 relative">
        <motion.h2
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.8 }}
          className="text-center text-4xl font-bold mb-4"
        >
          Our <span className="text-teal-400">Premium Services</span>
        </motion.h2>
        <p className="text-center text-gray-400 mb-16 max-w-2xl mx-auto">
          Cutting-edge solutions designed to revolutionize maritime operations and maximize efficiency
        </p>
        <div className="grid md:grid-cols-3 gap-10 max-w-6xl mx-auto">
          {services.map((item, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.2 }}
              whileHover={{
                scale: 1.05,
                boxShadow: "0 20px 60px rgba(20,184,166,0.4)",
                borderColor: "rgb(20,184,166)",
              }}
              className="p-8 rounded-2xl backdrop-blur-xl border border-teal-400/30 bg-gradient-to-br from-white/5 to-white/10 shadow-lg group cursor-pointer relative overflow-hidden"
            >
              <div className="absolute inset-0 bg-gradient-to-br from-teal-500/0 to-teal-500/20 opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
              <motion.div
                whileHover={{ rotate: 360, scale: 1.2 }}
                transition={{ duration: 0.6 }}
                className="text-teal-400 text-5xl mb-4 relative z-10"
              >
                {item.icon}
              </motion.div>
              <h3 className="text-2xl font-semibold relative z-10">{item.title}</h3>
              <p className="text-gray-300 mt-3 relative z-10">{item.desc}</p>
              <motion.div
                className="mt-6 text-teal-400 font-semibold opacity-0 group-hover:opacity-100 transition-opacity relative z-10"
                whileHover={{ x: 5 }}
              >
                Learn More →
              </motion.div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* ============ CLIENTS SECTION ============= */}
      <section className="py-24 px-10 bg-gradient-to-b from-[#031124] via-[#041830] to-[#031124] relative overflow-hidden">
        {/* Background decorative elements */}
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-20 left-10 w-72 h-72 bg-teal-500 rounded-full blur-[120px]"></div>
          <div className="absolute bottom-20 right-10 w-96 h-96 bg-blue-500 rounded-full blur-[140px]"></div>
        </div>

        <div className="relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center mb-16"
          >
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-teal-500/20 border border-teal-500/40 rounded-full mb-4">
              <FaUsers className="text-teal-400" />
              <span className="text-sm font-semibold text-teal-300">TRUSTED BY INDUSTRY LEADERS</span>
            </div>
            <h2 className="text-5xl font-bold mb-4">
              Our <span className="text-transparent bg-clip-text bg-gradient-to-r from-teal-400 to-cyan-400">Clients</span>
            </h2>
            <p className="text-gray-400 text-lg max-w-2xl mx-auto">
              Powering maritime excellence for the world's leading shipping companies
            </p>
          </motion.div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 max-w-6xl mx-auto">
            {clients.map((client, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, scale: 0.8, y: 30 }}
                whileInView={{ opacity: 1, scale: 1, y: 0 }}
                transition={{ 
                  duration: 0.6, 
                  delay: index * 0.1,
                  type: "spring",
                  stiffness: 100
                }}
                whileHover={{ 
                  scale: 1.08, 
                  y: -10,
                  boxShadow: "0 20px 60px rgba(20, 184, 166, 0.4)",
                  borderColor: "rgb(20, 184, 166)"
                }}
                className="group relative p-8 text-center bg-gradient-to-br from-white/5 to-white/10 rounded-2xl border border-teal-500/30 shadow-xl backdrop-blur-sm cursor-pointer overflow-hidden transition-all duration-300"
              >
                {/* Animated gradient background on hover */}
                <div className="absolute inset-0 bg-gradient-to-br from-teal-500/0 via-cyan-500/10 to-blue-500/0 opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                
                {/* Shine effect */}
                <div className="absolute inset-0 translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-1000 bg-gradient-to-r from-transparent via-white/10 to-transparent"></div>
                
                {/* Content */}
                <div className="relative z-10">
                  <motion.div
                    className="w-16 h-16 mx-auto mb-4 rounded-full bg-gradient-to-br from-teal-500 to-cyan-600 flex items-center justify-center text-white text-2xl font-bold shadow-lg"
                    whileHover={{ rotate: 360, scale: 1.1 }}
                    transition={{ duration: 0.6 }}
                  >
                    {client.charAt(0)}
                  </motion.div>
                  <h3 className="text-teal-300 group-hover:text-teal-200 text-xl font-bold transition-colors duration-300 mb-2">
                    {client}
                  </h3>
                  <div className="h-1 w-0 group-hover:w-full mx-auto bg-gradient-to-r from-teal-400 to-cyan-400 rounded-full transition-all duration-500"></div>
                </div>

                {/* Corner accent */}
                <div className="absolute top-0 right-0 w-20 h-20 bg-gradient-to-br from-teal-500/20 to-transparent rounded-bl-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
              </motion.div>
            ))}
          </div>

          {/* Bottom CTA */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.8 }}
            className="text-center mt-16"
          >
            <p className="text-gray-400 mb-6 text-lg">
              Join <span className="text-teal-400 font-bold">500+ vessels</span> optimizing their operations worldwide
            </p>
            <Link to="/contact">
              <motion.button
                whileHover={{ scale: 1.05, boxShadow: "0 10px 40px rgba(20, 184, 166, 0.4)" }}
                whileTap={{ scale: 0.98 }}
                className="px-8 py-4 bg-gradient-to-r from-teal-500 to-cyan-600 rounded-xl text-white font-semibold shadow-2xl hover:from-teal-400 hover:to-cyan-500 transition-all duration-300 flex items-center gap-2 mx-auto"
              >
                <span>Become a Client</span>
                <FaRocket className="text-lg" />
              </motion.button>
            </Link>
          </motion.div>
        </div>
      </section>

      {/* ============ STATS SECTION WITH ANIMATION ============= */}
      <section className="py-24 relative">
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-teal-500/5 to-transparent"></div>
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center text-4xl font-bold mb-16 relative z-10"
        >
          Our Impact <span className="text-teal-400">in Numbers</span>
        </motion.h2>
        <div className="grid md:grid-cols-4 gap-10 max-w-6xl mx-auto px-6 relative z-10">
          <AnimatedStat number="500+" label="Ships Monitored" icon={<FaShip />} />
          <AnimatedStat number="50M" label="Tons CO2 Reduced" icon={<FaAward />} />
          <AnimatedStat number="120+" label="Global Clients" icon={<FaUsers />} />
          <AnimatedStat number="98" label="Success Rate %" icon={<FaChartLine />} />
        </div>
      </section>

      {/* ============ PRICING COMPARISON ============= */}
      <ComparisonTable />
    </div>
  );
};

const services = [
  {
    icon: <FaGlobe />,
    title: "Emission Compliance",
    desc: "EU ETS, FuelEU Maritime, IMO DCS, CII & SEEMP compliance solutions.",
  },
  {
    icon: <FaCogs />,
    title: "Maritime Digitalization",
    desc: "Advanced digital solutions including fleet monitoring, inspection, and reporting tools.",
  },
  {
    icon: <FaSatellite />,
    title: "Flexible Maritime Communication",
    desc: "STARLINK, VSAT, FBB, IRIDIUM, 4G/5G connectivity solutions for vessels.",
  },
  {
    icon: <FaShip />,
    title: "Vessel Monitoring",
    desc: "High-precision onboard systems for fuel, emissions, and performance tracking.",
  },
  {
    icon: <FaCompass />,
    title: "Port & Technical Services",
    desc: "Smart port automation, technical consulting, and repair services.",
  },
  {
    icon: <FaWater />,
    title: "Environmental Management",
    desc: "IHM, BWT, VGP compliance, and sustainable operational practices.",
  },
];

const clients = [
  "Maersk", "Hapag-Lloyd", "MSC", "CMA CGM"
];

const stats = [
  { number: "25+", label: "Years of Expertise" },
  { number: "500+", label: "Global Clients" },
  { number: "1200+", label: "Smart Vessel Deployments" },
  { number: "98%", label: "Client Satisfaction Rate" },
];

export default LandingPage;
