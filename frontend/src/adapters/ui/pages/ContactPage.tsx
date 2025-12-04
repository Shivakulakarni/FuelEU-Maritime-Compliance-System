import React, { useState } from "react";
import { motion } from "framer-motion";
import { FaEnvelope, FaPhone, FaMapMarkerAlt, FaLinkedin, FaTwitter, FaFacebook, FaGlobe } from "react-icons/fa";
import { useToast } from "../context/ToastContext";

const ContactPage: React.FC = () => {
  const { showToast } = useToast();
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    company: "",
    phone: "",
    subject: "",
    message: ""
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // TODO: Implement form submission
    console.log("Form submitted:", formData);
    showToast("Thank you! We'll get back to you within 24 hours.", "success");
    setFormData({ name: "", email: "", company: "", phone: "", subject: "", message: "" });
  };

  return (
    <div className="space-y-6">
      {/* Hero Section */}
      <div className="bg-gradient-to-r from-teal-600 via-cyan-500 to-blue-500 rounded-2xl shadow-lg p-8 text-white">
        <h2 className="text-4xl font-bold mb-2">📧 Contact Us</h2>
        <p className="text-teal-100 text-lg">Get in touch with our team of maritime technology experts</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Contact Form */}
        <div className="lg:col-span-2 bg-white dark:bg-slate-800 rounded-2xl shadow-md p-8 border border-slate-200 dark:border-slate-700">
          <h3 className="text-2xl font-bold text-slate-800 dark:text-white mb-6">Send us a Message</h3>
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">Your Name *</label>
                <input
                  type="text"
                  required
                  value={formData.name}
                  onChange={(e) => setFormData({...formData, name: e.target.value})}
                  className="w-full px-4 py-3 border border-slate-300 dark:border-slate-600 rounded-lg focus:ring-2 focus:ring-teal-500 focus:border-transparent transition bg-white dark:bg-slate-700 text-slate-900 dark:text-white placeholder-slate-400 dark:placeholder-slate-500"
                  placeholder="John Doe"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">Email Address *</label>
                <input
                  type="email"
                  required
                  value={formData.email}
                  onChange={(e) => setFormData({...formData, email: e.target.value})}
                  className="w-full px-4 py-3 border border-slate-300 dark:border-slate-600 rounded-lg focus:ring-2 focus:ring-teal-500 focus:border-transparent transition bg-white dark:bg-slate-700 text-slate-900 dark:text-white placeholder-slate-400 dark:placeholder-slate-500"
                  placeholder="john@company.com"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">Company</label>
                <input
                  type="text"
                  value={formData.company}
                  onChange={(e) => setFormData({...formData, company: e.target.value})}
                  className="w-full px-4 py-3 border border-slate-300 dark:border-slate-600 rounded-lg focus:ring-2 focus:ring-teal-500 focus:border-transparent transition bg-white dark:bg-slate-700 text-slate-900 dark:text-white placeholder-slate-400 dark:placeholder-slate-500"
                  placeholder="Your Company Name"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">Phone</label>
                <input
                  type="tel"
                  value={formData.phone}
                  onChange={(e) => setFormData({...formData, phone: e.target.value})}
                  className="w-full px-4 py-3 border border-slate-300 dark:border-slate-600 rounded-lg focus:ring-2 focus:ring-teal-500 focus:border-transparent transition bg-white dark:bg-slate-700 text-slate-900 dark:text-white placeholder-slate-400 dark:placeholder-slate-500"
                  placeholder="+31 20 123 4567"
                />
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">Subject *</label>
              <input
                type="text"
                required
                value={formData.subject}
                onChange={(e) => setFormData({...formData, subject: e.target.value})}
                className="w-full px-4 py-3 border border-slate-300 dark:border-slate-600 rounded-lg focus:ring-2 focus:ring-teal-500 focus:border-transparent transition bg-white dark:bg-slate-700 text-slate-900 dark:text-white placeholder-slate-400 dark:placeholder-slate-500"
                placeholder="How can we help you?"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">Message *</label>
              <textarea
                required
                rows={6}
                value={formData.message}
                onChange={(e) => setFormData({...formData, message: e.target.value})}
                className="w-full px-4 py-3 border border-slate-300 dark:border-slate-600 rounded-lg focus:ring-2 focus:ring-teal-500 focus:border-transparent transition resize-none bg-white dark:bg-slate-700 text-slate-900 dark:text-white placeholder-slate-400 dark:placeholder-slate-500"
                placeholder="Tell us about your requirements..."
              />
            </div>

            <motion.button
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              type="submit"
              className="w-full bg-gradient-to-r from-teal-600 to-cyan-600 text-white px-6 py-4 rounded-lg font-semibold shadow-lg hover:shadow-xl transition duration-200"
            >
              Send Message
            </motion.button>
          </form>
        </div>

        {/* Contact Info */}
        <div className="space-y-6">
          {/* Quick Contact */}
          <div className="bg-white dark:bg-slate-800 rounded-2xl shadow-md p-6 border border-slate-200 dark:border-slate-700">
            <h3 className="text-xl font-bold text-slate-800 dark:text-white mb-4">Contact Information</h3>
            <div className="space-y-4">
              <div className="flex items-start gap-3">
                <FaMapMarkerAlt className="text-teal-600 text-xl mt-1 flex-shrink-0" />
                <div>
                  <p className="font-semibold text-slate-800">Head Office</p>
                  <p className="text-sm font-bold bg-gradient-to-r from-blue-600 via-cyan-600 to-teal-600 bg-clip-text text-transparent dark:from-cyan-400 dark:via-teal-400 dark:to-blue-400">Varuna Marine Services B.V.</p>
                  <p className="text-slate-600 text-sm">H.J.E. Wenckebachweg 58</p>
                  <p className="text-slate-600 text-sm">1114 AD Amsterdam-Duivendrecht</p>
                  <p className="text-slate-600 text-sm">The Netherlands</p>
                  <p className="text-slate-500 text-xs mt-2">
                    <strong>Registered:</strong> Kraaipanstraat 46, 1091 PM Amsterdam
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <FaPhone className="text-teal-600 text-xl mt-1 flex-shrink-0" />
                <div>
                  <p className="font-semibold text-slate-800">Phone</p>
                  <a href="tel:+31107640935" className="text-teal-600 text-sm hover:underline">
                    +31 107 640 935
                  </a>
                  <p className="text-slate-500 text-xs mt-1">KvK: 77988728</p>
                  <p className="text-slate-500 text-xs">VAT: NL861224139B01</p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <FaEnvelope className="text-teal-600 text-xl mt-1 flex-shrink-0" />
                <div>
                  <p className="font-semibold text-slate-800">Email</p>
                  <a href="mailto:info@varunamarine.eu" className="text-teal-600 text-sm hover:underline">
                    info@varunamarine.eu
                  </a>
                  <p className="text-slate-600 text-sm mt-1">24/7 Support Available</p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <FaGlobe className="text-teal-600 text-xl mt-1 flex-shrink-0" />
                <div>
                  <p className="font-semibold text-slate-800">Website</p>
                  <a href="https://varunamarine.eu" target="_blank" rel="noopener noreferrer" className="text-teal-600 text-sm hover:underline">
                    www.varunamarine.eu
                  </a>
                </div>
              </div>
            </div>
          </div>

          {/* Social Media */}
          <div className="bg-white dark:bg-slate-800 rounded-2xl shadow-md p-6 border border-slate-200 dark:border-slate-700">
            <h3 className="text-xl font-bold text-slate-800 dark:text-white mb-4">Connect With Us</h3>
            <div className="flex gap-3">
              <motion.a
                whileHover={{ scale: 1.1 }}
                href="https://www.linkedin.com/company/varuna-marine-services/"
                target="_blank"
                rel="noopener noreferrer"
                className="w-12 h-12 rounded-lg bg-gradient-to-br from-blue-500 to-blue-600 flex items-center justify-center text-white shadow-md hover:shadow-lg transition"
                title="LinkedIn"
              >
                <FaLinkedin className="text-xl" />
              </motion.a>
              <motion.a
                whileHover={{ scale: 1.1 }}
                href="https://x.com/Varunamarine"
                target="_blank"
                rel="noopener noreferrer"
                className="w-12 h-12 rounded-lg bg-gradient-to-br from-cyan-400 to-blue-500 flex items-center justify-center text-white shadow-md hover:shadow-lg transition"
                title="X (Twitter)"
              >
                <FaTwitter className="text-xl" />
              </motion.a>
              <motion.a
                whileHover={{ scale: 1.1 }}
                href="mailto:info@varunamarine.eu"
                className="w-12 h-12 rounded-lg bg-gradient-to-br from-teal-500 to-green-600 flex items-center justify-center text-white shadow-md hover:shadow-lg transition"
                title="Email Us"
              >
                <FaEnvelope className="text-xl" />
              </motion.a>
            </div>
          </div>

          {/* Office Hours */}
          <div className="bg-gradient-to-br from-teal-50 to-cyan-50 dark:from-slate-700 dark:to-slate-800 rounded-2xl shadow-md p-6 border border-teal-200 dark:border-slate-600">
            <h3 className="text-xl font-bold text-slate-800 dark:text-white mb-4">Office Hours</h3>
            <div className="space-y-2 text-sm">
              <div className="flex justify-between">
                <span className="text-slate-700 font-medium">Monday - Friday</span>
                <span className="text-slate-600">9:00 AM - 6:00 PM</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-700 font-medium">Saturday</span>
                <span className="text-slate-600">10:00 AM - 2:00 PM</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-700 font-medium">Sunday</span>
                <span className="text-slate-600">Closed</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Interactive Map */}
      <div className="bg-white dark:bg-slate-800 rounded-2xl shadow-md overflow-hidden border border-slate-200 dark:border-slate-700">
        <iframe
          src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2436.6347949647677!2d4.938517315774654!3d52.32574997978033!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x47c609e5c0ea0ab5%3A0x8f68f7a4f8e9b7c!2sAmsterdam-Duivendrecht%2C%20Netherlands!5e0!3m2!1sen!2s!4v1638888888888!5m2!1sen!2s"
          width="100%"
          height="450"
          style={{ border: 0 }}
          allowFullScreen
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
          title="Varuna Marine Services Office Location"
        ></iframe>
      </div>
    </div>
  );
};

export default ContactPage;
