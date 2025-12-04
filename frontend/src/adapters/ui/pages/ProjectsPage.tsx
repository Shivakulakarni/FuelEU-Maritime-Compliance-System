import React from "react";
import { motion } from "framer-motion";
import { FaRocket, FaShip, FaLightbulb, FaCog } from "react-icons/fa";

const ProjectsPage: React.FC = () => {
  return (
    <div className="space-y-6">
      {/* Hero Section */}
      <div className="bg-gradient-to-r from-purple-600 via-pink-500 to-red-500 rounded-2xl shadow-lg p-8 text-white">
        <h2 className="text-4xl font-bold mb-2">🚀 Our Projects</h2>
        <p className="text-purple-100 text-lg">Innovative maritime solutions transforming the industry</p>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <div className="bg-white rounded-xl shadow-md p-6 border-l-4 border-purple-500">
          <div className="text-4xl mb-3">📊</div>
          <p className="text-slate-600 text-sm font-medium">Total Projects</p>
          <p className="text-4xl font-bold text-purple-600 mt-2">{projects.length}</p>
        </div>
        <div className="bg-white rounded-xl shadow-md p-6 border-l-4 border-green-500">
          <div className="text-4xl mb-3">✅</div>
          <p className="text-slate-600 text-sm font-medium">Completed</p>
          <p className="text-4xl font-bold text-green-600 mt-2">
            {projects.filter(p => p.status === "Completed").length}
          </p>
        </div>
        <div className="bg-white rounded-xl shadow-md p-6 border-l-4 border-orange-500">
          <div className="text-4xl mb-3">⚡</div>
          <p className="text-slate-600 text-sm font-medium">In Progress</p>
          <p className="text-4xl font-bold text-orange-600 mt-2">
            {projects.filter(p => p.status === "In Progress").length}
          </p>
        </div>
        <div className="bg-white rounded-xl shadow-md p-6 border-l-4 border-blue-500">
          <div className="text-4xl mb-3">🎯</div>
          <p className="text-slate-600 text-sm font-medium">Success Rate</p>
          <p className="text-4xl font-bold text-blue-600 mt-2">98%</p>
        </div>
      </div>

      {/* Projects Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {projects.map((project, index) => (
          <motion.div
            key={index}
            whileHover={{ scale: 1.03 }}
            className="bg-white rounded-2xl shadow-md overflow-hidden border border-slate-200 hover:shadow-xl transition duration-300"
          >
            <div className={`h-48 bg-gradient-to-br ${project.gradient} flex items-center justify-center`}>
              <div className="text-7xl">{project.icon}</div>
            </div>
            <div className="p-6">
              <div className="flex items-center justify-between mb-3">
                <span className={`px-3 py-1 rounded-full text-xs font-semibold ${
                  project.status === "Completed" 
                    ? "bg-green-100 text-green-800" 
                    : "bg-orange-100 text-orange-800"
                }`}>
                  {project.status}
                </span>
                <span className="text-sm text-slate-500">{project.year}</span>
              </div>
              <h3 className="text-xl font-bold text-slate-800 mb-2">{project.title}</h3>
              <p className="text-slate-600 text-sm mb-4">{project.description}</p>
              <div className="flex flex-wrap gap-2">
                {project.technologies.map((tech, i) => (
                  <span key={i} className="px-2 py-1 bg-slate-100 text-slate-700 rounded text-xs">
                    {tech}
                  </span>
                ))}
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
};

const projects = [
  {
    icon: "🚢",
    title: "Fleet Emissions Monitoring",
    description: "Real-time GHG emissions tracking system for global maritime fleet with AI-powered analytics",
    status: "Completed",
    year: 2024,
    gradient: "from-blue-400 to-cyan-500",
    technologies: ["IoT", "AI/ML", "Cloud"]
  },
  {
    icon: "⚓",
    title: "Smart Port Automation",
    description: "Automated cargo handling and vessel scheduling system reducing turnaround time by 35%",
    status: "In Progress",
    year: 2025,
    gradient: "from-purple-400 to-pink-500",
    technologies: ["Automation", "5G", "Edge Computing"]
  },
  {
    icon: "🌊",
    title: "Fuel Optimization Platform",
    description: "Route planning and fuel consumption optimization saving 20% operational costs",
    status: "Completed",
    year: 2024,
    gradient: "from-green-400 to-teal-500",
    technologies: ["Big Data", "Optimization", "APIs"]
  },
  {
    icon: "📡",
    title: "Satellite Communication Hub",
    description: "High-speed maritime connectivity using Starlink and VSAT hybrid solutions",
    status: "Completed",
    year: 2023,
    gradient: "from-orange-400 to-red-500",
    technologies: ["Starlink", "VSAT", "Network"]
  },
  {
    icon: "🔧",
    title: "Predictive Maintenance AI",
    description: "Machine learning system predicting equipment failures before they occur",
    status: "In Progress",
    year: 2025,
    gradient: "from-indigo-400 to-purple-500",
    technologies: ["AI/ML", "Predictive", "Analytics"]
  },
  {
    icon: "📊",
    title: "Compliance Dashboard",
    description: "Unified dashboard for EU ETS, FuelEU Maritime, IMO DCS, and CII compliance",
    status: "Completed",
    year: 2024,
    gradient: "from-cyan-400 to-blue-500",
    technologies: ["React", "TypeScript", "Cloud"]
  }
];

export default ProjectsPage;
