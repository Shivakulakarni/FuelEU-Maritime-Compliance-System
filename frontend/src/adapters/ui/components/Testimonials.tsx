import React from "react";

const testimonials = [
  { name: "John Doe", feedback: "MarineTech Global transformed our fleet operations with cutting-edge technology.", img: "/src/assets/images/logo.png" },
  { name: "Jane Smith", feedback: "Innovative, sustainable solutions that really work for large-scale marine systems.", img: "/src/assets/images/logo.png" },
];

const Testimonials: React.FC = () => {
  return (
    <section id="testimonials" className="py-24 bg-gradient-to-b from-[#003a5c] to-[#005e80] text-white">
      <div className="max-w-6xl mx-auto text-center mb-16">
        <h2 className="text-4xl font-bold text-teal-300 mb-4">Testimonials</h2>
        <p className="text-gray-300 text-lg">What our clients say</p>
      </div>
      <div className="max-w-6xl mx-auto flex overflow-x-scroll gap-8 scrollbar-hide">
        {testimonials.map((test, idx) => (
          <div key={idx} className="min-w-[300px] bg-white/10 backdrop-blur-md rounded-2xl p-8 flex-shrink-0 shadow-lg border border-teal-400/40">
            <img src={test.img} alt={test.name} className="w-16 h-16 rounded-full mx-auto mb-4" />
            <p className="text-gray-300 mb-2">"{test.feedback}"</p>
            <h3 className="text-white font-semibold">{test.name}</h3>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Testimonials;
