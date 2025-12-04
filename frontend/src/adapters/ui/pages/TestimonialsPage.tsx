import React from "react";
import { motion } from "framer-motion";
import { FaStar, FaQuoteLeft } from "react-icons/fa";

const TestimonialsPage: React.FC = () => {
  return (
    <div className="space-y-6">
      {/* Hero Section */}
      <div className="bg-gradient-to-r from-indigo-600 via-purple-500 to-pink-500 rounded-2xl shadow-lg p-8 text-white">
        <h2 className="text-4xl font-bold mb-2">⭐ Client Testimonials</h2>
        <p className="text-indigo-100 text-lg">What our partners say about working with us</p>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <div className="bg-white rounded-xl shadow-md p-6 border-l-4 border-indigo-500">
          <div className="text-4xl mb-3">⭐</div>
          <p className="text-slate-600 text-sm font-medium">Average Rating</p>
          <p className="text-4xl font-bold text-indigo-600 mt-2">4.9</p>
        </div>
        <div className="bg-white rounded-xl shadow-md p-6 border-l-4 border-green-500">
          <div className="text-4xl mb-3">✅</div>
          <p className="text-slate-600 text-sm font-medium">Satisfied Clients</p>
          <p className="text-4xl font-bold text-green-600 mt-2">500+</p>
        </div>
        <div className="bg-white rounded-xl shadow-md p-6 border-l-4 border-orange-500">
          <div className="text-4xl mb-3">🌍</div>
          <p className="text-slate-600 text-sm font-medium">Countries Served</p>
          <p className="text-4xl font-bold text-orange-600 mt-2">45+</p>
        </div>
        <div className="bg-white rounded-xl shadow-md p-6 border-l-4 border-blue-500">
          <div className="text-4xl mb-3">🏆</div>
          <p className="text-slate-600 text-sm font-medium">Industry Awards</p>
          <p className="text-4xl font-bold text-blue-600 mt-2">12</p>
        </div>
      </div>

      {/* Testimonials Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {testimonials.map((testimonial, index) => (
          <motion.div
            key={index}
            whileHover={{ scale: 1.02 }}
            className="bg-white rounded-2xl shadow-md p-8 border border-slate-200 hover:shadow-xl transition duration-300"
          >
            <div className="flex items-start gap-4 mb-4">
              <div className={`w-16 h-16 rounded-full bg-gradient-to-br ${testimonial.avatarColor} flex items-center justify-center text-white text-2xl font-bold shadow-lg`}>
                {testimonial.name.charAt(0)}
              </div>
              <div className="flex-1">
                <h4 className="font-bold text-slate-800 text-lg">{testimonial.name}</h4>
                <p className="text-slate-600 text-sm">{testimonial.role}</p>
                <p className="text-slate-500 text-sm font-semibold">{testimonial.company}</p>
              </div>
              <div className="flex gap-1">
                {[...Array(testimonial.rating)].map((_, i) => (
                  <FaStar key={i} className="text-yellow-400" />
                ))}
              </div>
            </div>
            
            <div className="relative">
              <FaQuoteLeft className="absolute -top-2 -left-2 text-slate-200 text-3xl" />
              <p className="text-slate-700 italic pl-6 leading-relaxed">{testimonial.content}</p>
            </div>

            <div className="mt-4 pt-4 border-t border-slate-100">
              <div className="flex gap-2 flex-wrap">
                {testimonial.tags.map((tag, i) => (
                  <span key={i} className="px-2 py-1 bg-indigo-50 text-indigo-700 rounded text-xs font-medium">
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          </motion.div>
        ))}
      </div>

      {/* Video Testimonials Section */}
      <div className="bg-white rounded-2xl shadow-md p-8 border border-slate-200">
        <h3 className="text-2xl font-bold text-slate-800 mb-6">Video Testimonials</h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {[1, 2, 3].map((item) => (
            <div key={item} className="relative aspect-video bg-gradient-to-br from-slate-100 to-slate-200 rounded-xl overflow-hidden shadow-md hover:shadow-lg transition cursor-pointer group">
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="w-16 h-16 rounded-full bg-white/90 flex items-center justify-center group-hover:scale-110 transition">
                  <div className="text-indigo-600 text-2xl">▶</div>
                </div>
              </div>
              <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/70 to-transparent p-4">
                <p className="text-white font-semibold text-sm">Client Success Story #{item}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

const testimonials = [
  {
    name: "Johan Petersen",
    role: "Fleet Operations Manager",
    company: "Maersk Line",
    rating: 5,
    content: "The emission monitoring system has transformed our compliance reporting. Real-time data and automated calculations have saved us countless hours and eliminated human errors.",
    avatarColor: "from-blue-500 to-cyan-500",
    tags: ["Emissions", "Compliance", "Automation"]
  },
  {
    name: "Sarah Mitchell",
    role: "Chief Technology Officer",
    company: "Hapag-Lloyd",
    rating: 5,
    content: "Outstanding support and innovative solutions. The satellite communication integration was seamless, and we've seen zero downtime since implementation.",
    avatarColor: "from-purple-500 to-pink-500",
    tags: ["Communication", "Technology", "Reliability"]
  },
  {
    name: "Carlos Rodriguez",
    role: "Sustainability Director",
    company: "MSC Mediterranean Shipping",
    rating: 5,
    content: "Their carbon capture technology is revolutionary. We've reduced our emissions by 70% on key routes. The ROI was achieved in just 18 months.",
    avatarColor: "from-green-500 to-teal-500",
    tags: ["Sustainability", "Innovation", "ROI"]
  },
  {
    name: "Akiko Tanaka",
    role: "VP Engineering",
    company: "NYK Line",
    rating: 5,
    content: "The predictive maintenance system has been a game-changer. Equipment failures dropped by 60%, and our maintenance costs are down 45%.",
    avatarColor: "from-orange-500 to-red-500",
    tags: ["Maintenance", "AI", "Cost Savings"]
  },
  {
    name: "Michael O'Brien",
    role: "Operations Director",
    company: "Wilhelmsen Ship Management",
    rating: 5,
    content: "Best-in-class solutions with exceptional customer service. The team understood our unique requirements and delivered beyond expectations.",
    avatarColor: "from-indigo-500 to-purple-500",
    tags: ["Service", "Customization", "Excellence"]
  },
  {
    name: "Emma Larsson",
    role: "Environmental Compliance Lead",
    company: "Atlantic Lloyd",
    rating: 5,
    content: "FuelEU Maritime compliance is complex, but their platform makes it straightforward. Automated reporting saves us 20+ hours per week.",
    avatarColor: "from-pink-500 to-red-500",
    tags: ["FuelEU", "Compliance", "Efficiency"]
  }
];

export default TestimonialsPage;
