import React, { useEffect, useState } from "react";

const stats = [
  { label: "Years of Expertise", value: 25 },
  { label: "Global Clients", value: 500 },
  { label: "Smart Vessel Deployments", value: 1200 },
  { label: "Satisfaction Rate", value: 98 },
];

const Stats: React.FC = () => {
  const [counts, setCounts] = useState([0, 0, 0, 0]);

  useEffect(() => {
    stats.forEach((stat, idx) => {
      let start = 0;
      const end = stat.value;
      const interval = setInterval(() => {
        start += Math.ceil(end / 100);
        if (start >= end) {
          start = end;
          clearInterval(interval);
        }
        setCounts((prev) => {
          const newCounts = [...prev];
          newCounts[idx] = start;
          return newCounts;
        });
      }, 20);
    });
  }, []);

  return (
    <section className="py-24 bg-gradient-to-b from-[#003a5c] to-[#005e80] text-white">
      <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-8 text-center">
        {stats.map((stat, index) => (
          <div key={index} className="bg-white/10 backdrop-blur-md rounded-2xl p-8 shadow-lg border border-teal-400/40">
            <h3 className="text-4xl font-bold text-teal-400 mb-2">{counts[index]}{stat.label === "Satisfaction Rate" ? "%" : ""}</h3>
            <p className="text-gray-300">{stat.label}</p>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Stats;
