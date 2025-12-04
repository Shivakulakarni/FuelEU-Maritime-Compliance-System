import React from "react";

const projects = [
  { title: "Deep-Sea Research Vessel Upgrade", description: "Enhancing vessel efficiency with next-gen AI systems.", img: "/assets/images/project1.png" },
  { title: "Smart Port Digital Twin", description: "Digital modeling for optimized port management.", img: "/assets/images/project2.png" },
  { title: "Hybrid Eco-Fuel Engine Conversion", description: "Reducing emissions with hybrid propulsion systems.", img: "/assets/images/project3.png" },
  { title: "Autonomous Surface Vessel Prototype", description: "Next-gen autonomous vessel testing.", img: "/assets/images/project4.png" },
];

const Projects: React.FC = () => (
  <section id="projects" className="py-24 bg-[#001f3f] text-white">
    <div className="max-w-6xl mx-auto text-center mb-16">
      <h2 className="text-4xl font-bold text-teal-300 mb-4">Our Projects</h2>
      <p className="text-gray-300 text-lg">High-impact marine engineering case studies</p>
    </div>
    <div className="max-w-6xl mx-auto flex gap-8 overflow-x-auto px-4 py-8 scrollbar-hide">
      {projects.map((p, idx) => (
        <div key={idx} className="min-w-[300px] bg-white/10 backdrop-blur-md rounded-3xl p-6 flex-shrink-0 hover:scale-105 transition-all shadow-lg border border-teal-400/30">
          <img src={p.img} alt={p.title} className="rounded-2xl mb-4"/>
          <h3 className="text-xl font-semibold text-white mb-2">{p.title}</h3>
          <p className="text-gray-300">{p.description}</p>
          <button className="mt-4 px-4 py-2 bg-teal-400 hover:bg-teal-500 rounded-lg text-white transition-all">Learn More</button>
        </div>
      ))}
    </div>
  </section>
);

export default Projects;
