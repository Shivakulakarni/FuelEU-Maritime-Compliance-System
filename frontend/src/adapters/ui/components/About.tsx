import React from "react";

const About: React.FC = () => (
  <section id="about" className="py-24 bg-[#001f3f] text-white">
    <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-12 items-center px-4">
      <div>
        <h2 className="text-4xl font-bold text-teal-300 mb-4">Innovation in Marine Engineering</h2>
        <p className="text-gray-300 mb-4">
          We build futuristic, sustainable marine solutions combining AI, IoT, and cutting-edge technology for high-performance operations.
        </p>
        <p className="text-gray-300">
          From vessel monitoring to port automation, our systems are designed to improve efficiency, reduce carbon footprint, and enable smart marine operations worldwide.
        </p>
      </div>
      <div className="bg-gradient-to-br from-blue-500 to-teal-500 rounded-3xl shadow-lg h-64 flex items-center justify-center">
        <div className="text-center">
          <div className="text-6xl mb-4">🌊</div>
          <p className="text-xl font-semibold">Ocean Technology</p>
        </div>
      </div>
    </div>
  </section>
);

export default About;
