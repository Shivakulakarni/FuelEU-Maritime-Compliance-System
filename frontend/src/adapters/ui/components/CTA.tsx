import React from "react";

const CTA: React.FC = () => {
  return (
    <section className="py-24 bg-gradient-to-r from-teal-400/20 via-teal-500/20 to-teal-400/20 text-white text-center backdrop-blur-md rounded-2xl mx-8">
      <h2 className="text-4xl font-bold mb-4">Ready to Upgrade Your Marine Operations?</h2>
      <button className="px-6 py-3 bg-teal-400 hover:bg-teal-500 rounded-lg shadow-lg transition">
        Contact Us
      </button>
    </section>
  );
};

export default CTA;
