import React from "react";
import { FaCube, FaRobot, FaSatellite, FaLeaf } from "react-icons/fa";

const innovations = [
  { icon: <FaCube />, title: "3D Interactive Marine Models" },
  { icon: <FaRobot />, title: "AI Ocean Risk Predictor" },
  { icon: <FaSatellite />, title: "AR Fleet Visualizer" },
  { icon: <FaLeaf />, title: "Environmental Monitoring Sensors" },
];

const Innovations: React.FC = () => {
  return (
    <section id="innovations" className="py-24 bg-[#001f3f] text-white">
      <div className="max-w-6xl mx-auto text-center mb-16">
        <h2 className="text-4xl font-bold text-teal-300 mb-4">Innovations</h2>
        <p className="text-gray-300 text-lg">Next-gen marine technologies transforming the industry</p>
      </div>
      <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-8">
        {innovations.map((item, index) => (
          <div key={index} className="bg-white/10 backdrop-blur-md rounded-2xl p-8 flex flex-col items-center text-center hover:scale-105 transition transform shadow-lg border border-teal-400/40">
            <div className="text-teal-400 text-5xl mb-4">{item.icon}</div>
            <h3 className="text-xl font-semibold text-white">{item.title}</h3>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Innovations;
