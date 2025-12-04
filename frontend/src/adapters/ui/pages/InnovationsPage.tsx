import React from "react";
import { motion } from "framer-motion";
import { FaLightbulb, FaRobot, FaSatellite, FaWater } from "react-icons/fa";

const InnovationsPage: React.FC = () => {
  return (
    <div className="space-y-6">
      {/* Hero Section */}
      <div className="bg-gradient-to-r from-yellow-600 via-orange-500 to-red-500 rounded-2xl shadow-lg p-8 text-white">
        <h2 className="text-4xl font-bold mb-2">💡 Innovations</h2>
        <p className="text-yellow-100 text-lg">Pioneering technology shaping the future of maritime</p>
      </div>

      {/* Innovations Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {innovations.map((innovation, index) => (
          <motion.div
            key={index}
            whileHover={{ y: -5 }}
            className="bg-white rounded-2xl shadow-md overflow-hidden border border-slate-200 hover:shadow-xl transition duration-300"
          >
            <div className={`h-2 bg-gradient-to-r ${innovation.gradient}`}></div>
            <div className="p-8">
              <div className="flex items-start gap-4 mb-4">
                <div className={`text-5xl p-4 rounded-2xl bg-gradient-to-br ${innovation.gradient} text-white shadow-lg`}>
                  {innovation.icon}
                </div>
                <div className="flex-1">
                  <h3 className="text-2xl font-bold text-slate-800 mb-2">{innovation.title}</h3>
                  <p className="text-slate-600">{innovation.description}</p>
                </div>
              </div>
              
              <div className="bg-gradient-to-r from-blue-50 to-cyan-50 rounded-xl p-4 mb-4">
                <h4 className="font-semibold text-slate-800 mb-2">Impact:</h4>
                <p className="text-slate-700 text-sm">{innovation.impact}</p>
              </div>

              <div className="flex flex-wrap gap-2">
                {innovation.technologies.map((tech, i) => (
                  <span key={i} className="px-3 py-1 bg-slate-100 text-slate-700 rounded-full text-sm font-medium">
                    {tech}
                  </span>
                ))}
              </div>
            </div>
          </motion.div>
        ))}
      </div>

      {/* Innovation Timeline */}
      <div className="bg-white rounded-2xl shadow-md p-8 border border-slate-200">
        <h3 className="text-2xl font-bold text-slate-800 mb-6">Innovation Roadmap 2024-2026</h3>
        <div className="space-y-6">
          {roadmap.map((item, index) => (
            <div key={index} className="flex gap-4">
              <div className="flex flex-col items-center">
                <div className={`w-12 h-12 rounded-full bg-gradient-to-br ${item.color} flex items-center justify-center text-white font-bold shadow-lg`}>
                  {item.year}
                </div>
                {index < roadmap.length - 1 && (
                  <div className="w-1 flex-1 bg-slate-200 my-2"></div>
                )}
              </div>
              <div className="flex-1 pb-8">
                <h4 className="font-semibold text-slate-800 mb-2">{item.milestone}</h4>
                <p className="text-slate-600 text-sm">{item.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

const innovations = [
  {
    icon: "🤖",
    title: "AI-Powered Route Optimization",
    description: "Machine learning algorithms that analyze weather patterns, ocean currents, and fuel prices to suggest optimal routes in real-time",
    impact: "30% reduction in fuel consumption and 25% decrease in voyage time",
    gradient: "from-blue-500 to-cyan-500",
    technologies: ["TensorFlow", "Python", "Real-time ML", "Weather APIs"]
  },
  {
    icon: "📡",
    title: "Hybrid Satellite Network",
    description: "Seamless switching between Starlink, VSAT, and 5G networks ensuring 99.9% uptime for critical maritime operations",
    impact: "Zero downtime communication, 10x faster data transfer speeds",
    gradient: "from-purple-500 to-pink-500",
    technologies: ["Starlink", "VSAT", "5G", "Network Orchestration"]
  },
  {
    icon: "⚡",
    title: "Smart Energy Management",
    description: "IoT-based energy monitoring system optimizing power distribution across vessel systems with predictive load balancing",
    impact: "40% improvement in energy efficiency, 50% reduction in generator runtime",
    gradient: "from-green-500 to-teal-500",
    technologies: ["IoT Sensors", "Edge AI", "Power Management", "Digital Twin"]
  },
  {
    icon: "🌊",
    title: "Digital Twin Technology",
    description: "Virtual replicas of vessels providing real-time simulation and predictive maintenance capabilities",
    impact: "60% reduction in unplanned downtime, 45% decrease in maintenance costs",
    gradient: "from-orange-500 to-red-500",
    technologies: ["3D Modeling", "IoT", "Cloud Computing", "Simulation"]
  },
  {
    icon: "🔬",
    title: "Emission Capture System",
    description: "Revolutionary onboard carbon capture technology integrated with existing exhaust systems",
    impact: "Up to 80% CO2 emission reduction, compliance with strictest regulations",
    gradient: "from-indigo-500 to-purple-500",
    technologies: ["Carbon Capture", "Chemical Engineering", "Sensors", "Analytics"]
  },
  {
    icon: "🛡️",
    title: "Cyber Security Shield",
    description: "Multi-layer cybersecurity platform protecting vessel systems from maritime-specific cyber threats",
    impact: "Zero security breaches, real-time threat detection and response",
    gradient: "from-red-500 to-pink-500",
    technologies: ["AI Security", "Blockchain", "Encryption", "Threat Intelligence"]
  }
];

const roadmap = [
  {
    year: "24",
    milestone: "Quantum Communication Testing",
    description: "First quantum-encrypted maritime communication trials",
    color: "from-blue-500 to-cyan-500"
  },
  {
    year: "25",
    milestone: "Autonomous Navigation Beta",
    description: "AI-driven autonomous navigation system for coastal routes",
    color: "from-purple-500 to-pink-500"
  },
  {
    year: "26",
    milestone: "Zero-Emission Fleet Platform",
    description: "Complete platform for transitioning to hydrogen and ammonia fuels",
    color: "from-green-500 to-teal-500"
  }
];

export default InnovationsPage;
