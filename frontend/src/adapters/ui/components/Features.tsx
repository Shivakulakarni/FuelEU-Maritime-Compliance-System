import React from "react";
import { FaShip, FaSatellite, FaRobot, FaChartLine, FaWater, FaLeaf } from "react-icons/fa";

const features = [
  { icon: <FaShip />, title: "AI-Powered Marine Navigation Systems" },
  { icon: <FaWater />, title: "High-Precision Vessel Monitoring" },
  { icon: <FaChartLine />, title: "Real-Time Ocean Analytics" },
  { icon: <FaSatellite />, title: "Satellite Fleet Tracking" },
  { icon: <FaRobot />, title: "Smart Port Automation" },
  { icon: <FaLeaf />, title: "Eco-Friendly Marine Engineering" },
];

const Features: React.FC = () => (
  <section id="features" className="py-24 bg-gradient-to-b from-[#003a5c] to-[#005e80]">
    <div className="max-w-6xl mx-auto text-center mb-16">
      <h2 className="text-4xl font-bold text-teal-300 mb-4">Key Features</h2>
      <p className="text-gray-300 text-lg">Our marine solutions offer unmatched innovation and efficiency</p>
    </div>
    <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-3 lg:grid-cols-3 gap-8 px-4">
      {features.map((f, idx) => (
        <div key={idx} className="bg-white/10 backdrop-blur-md rounded-3xl p-8 flex flex-col items-center text-center transform hover:scale-105 hover:shadow-xl border border-teal-400/40 transition-all">
          <div className="text-teal-400 text-5xl mb-4">{f.icon}</div>
          <h3 className="text-xl font-semibold mb-2 text-white">{f.title}</h3>
        </div>
      ))}
    </div>
  </section>
);

export default Features;
