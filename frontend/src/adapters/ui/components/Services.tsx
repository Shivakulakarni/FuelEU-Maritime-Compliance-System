import React from "react";
import { FaRobot, FaShip, FaChartLine, FaSatellite, FaWater, FaLeaf } from "react-icons/fa";

const services = [
  { icon: <FaRobot />, title: "Marine Automation & Control Systems" },
  { icon: <FaShip />, title: "Robotic Underwater Vehicles" },
  { icon: <FaChartLine />, title: "Ship Digitalization & IoT" },
  { icon: <FaSatellite />, title: "Port Intelligence Systems" },
  { icon: <FaWater />, title: "Marine Data Visualization" },
  { icon: <FaLeaf />, title: "Sustainable Vessel Design" },
];

const Services: React.FC = () => (
  <section id="services" className="py-24 bg-gradient-to-b from-[#005e80] to-[#007a99]">
    <div className="max-w-6xl mx-auto text-center mb-16">
      <h2 className="text-4xl font-bold text-teal-300 mb-4">Our Services</h2>
      <p className="text-gray-300 text-lg">Advanced marine technologies delivering sustainable impact</p>
    </div>
    <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-3 lg:grid-cols-3 gap-8 px-4">
      {services.map((s, idx) => (
        <div key={idx} className="bg-white/10 backdrop-blur-md rounded-3xl p-8 flex flex-col items-center text-center transform hover:scale-105 hover:shadow-xl border border-teal-400/40 transition-all">
          <div className="text-teal-400 text-5xl mb-4">{s.icon}</div>
          <h3 className="text-xl font-semibold mb-2 text-white">{s.title}</h3>
        </div>
      ))}
    </div>
  </section>
);

export default Services;
