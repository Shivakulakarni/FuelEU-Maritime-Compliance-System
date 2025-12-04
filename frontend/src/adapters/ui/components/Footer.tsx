import React, { useState } from "react";
import { Link } from "react-router-dom";
import { FaFacebookF, FaTwitter, FaLinkedinIn, FaYoutube, FaCheckCircle, FaPaperPlane, FaEnvelope } from "react-icons/fa";
import { motion, AnimatePresence } from "framer-motion";
import { useToast } from "../context/ToastContext";

const Footer: React.FC = () => {
  const [email, setEmail] = useState("");
  const [isSubscribed, setIsSubscribed] = useState(false);
  const { showToast } = useToast();

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (email && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      setIsSubscribed(true);
      showToast("🎉 Successfully subscribed to our newsletter!", "success");
      setTimeout(() => {
        setEmail("");
        setIsSubscribed(false);
      }, 3000);
    } else {
      showToast("Please enter a valid email address", "error");
    }
  };

  return (
    <footer className="mt-16 bg-gradient-to-t from-[#031322] to-[#02111B] border-t border-white/6">
      <div className="max-w-7xl mx-auto px-6 py-12 grid grid-cols-1 md:grid-cols-4 gap-8">
        <div>
          <div className="flex items-center gap-3 mb-4">
            <motion.div 
              whileHover={{ rotate: 360 }}
              transition={{ duration: 0.6 }}
              className="w-12 h-12 rounded-lg bg-gradient-to-br from-cyan-400 to-blue-600 flex items-center justify-center text-black font-bold cursor-pointer"
            >
              ⚓
            </motion.div>
            <div>
              <div className="text-xl font-bold bg-gradient-to-r from-teal-400 via-cyan-300 to-blue-400 bg-clip-text text-transparent">Varuna Marine Services</div>
              <div className="text-xs font-semibold bg-gradient-to-r from-emerald-400 to-teal-400 bg-clip-text text-transparent">Smart Sustainable Shipping</div>
            </div>
          </div>
          <p className="text-white/60 text-sm mb-3">
            Your trusted partner for maritime solutions. DNV approved ISO 9001:2015 certified.
          </p>
          <p className="text-white/40 text-xs">
            KvK: 77988728 | VAT: NL861224139B01
          </p>
        </div>

        <div>
          <h4 className="font-semibold text-white/90 mb-3">Company</h4>
          <ul className="space-y-2 text-sm text-white/60">
            <li><Link to="/" className="hover:text-teal-300 transition-colors hover:pl-1 duration-200">About</Link></li>
            <li><Link to="/contact" className="hover:text-teal-300 transition-colors hover:pl-1 duration-200">Careers</Link></li>
            <li><Link to="/faq" className="hover:text-teal-300 transition-colors hover:pl-1 duration-200">FAQ</Link></li>
            <li><Link to="/innovations" className="hover:text-teal-300 transition-colors hover:pl-1 duration-200">Blog</Link></li>
          </ul>
        </div>

        <div>
          <h4 className="font-semibold text-white/90 mb-3">Services</h4>
          <ul className="space-y-2 text-sm text-white/60">
            <li><Link to="/projects" className="hover:text-teal-300 transition-colors hover:pl-1 duration-200">Automation</Link></li>
            <li><Link to="/routes" className="hover:text-teal-300 transition-colors hover:pl-1 duration-200">Navigation</Link></li>
            <li><Link to="/pooling" className="hover:text-teal-300 transition-colors hover:pl-1 duration-200">Fleet Management</Link></li>
          </ul>
        </div>

        <div>
          <h4 className="font-semibold text-white/90 mb-3">Follow & Subscribe</h4>
          <div className="flex items-center gap-3 text-teal-300 mb-4">
            <motion.a
              whileHover={{ scale: 1.2, y: -3 }}
              href="https://www.linkedin.com/company/varuna-marine-services/"
              target="_blank"
              rel="noopener noreferrer"
              className="w-8 h-8 bg-white/5 hover:bg-white/10 rounded-full flex items-center justify-center transition-colors"
              title="LinkedIn"
            >
              <FaLinkedinIn />
            </motion.a>
            <motion.a
              whileHover={{ scale: 1.2, y: -3 }}
              href="https://x.com/Varunamarine"
              target="_blank"
              rel="noopener noreferrer"
              className="w-8 h-8 bg-white/5 hover:bg-white/10 rounded-full flex items-center justify-center transition-colors"
              title="X (Twitter)"
            >
              <FaTwitter />
            </motion.a>
            <motion.a
              whileHover={{ scale: 1.2, y: -3 }}
              href="mailto:info@varunamarine.eu"
              className="w-8 h-8 bg-white/5 hover:bg-white/10 rounded-full flex items-center justify-center transition-colors"
              title="Email Us"
            >
              <FaEnvelope />
            </motion.a>
          </div>

          <div>
            <label className="text-xs text-white/60 flex items-center gap-2 mb-2">
              Newsletter
              <span className="px-2 py-0.5 bg-teal-500/20 text-teal-300 rounded-full text-[10px] font-semibold">
                WEEKLY UPDATES
              </span>
            </label>
            <form onSubmit={handleSubscribe} className="mt-2">
              <div className="flex gap-2">
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="your@email.com"
                  className="flex-1 px-3 py-2 rounded-lg bg-white/5 dark:bg-slate-700 border border-white/10 dark:border-slate-600 text-white/90 dark:text-white placeholder-white/40 dark:placeholder-slate-400 focus:outline-none focus:border-teal-400 focus:bg-white/10 dark:focus:bg-slate-600 transition-all"
                />
                <motion.button
                  type="submit"
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="px-4 py-2 rounded-lg bg-gradient-to-r from-teal-400 to-cyan-500 text-black font-semibold hover:from-teal-300 hover:to-cyan-400 transition-all flex items-center gap-2"
                >
                  {isSubscribed ? (
                    <FaCheckCircle className="text-lg" />
                  ) : (
                    <FaPaperPlane className="text-sm" />
                  )}
                </motion.button>
              </div>
              <AnimatePresence>
                {isSubscribed && (
                  <motion.p
                    initial={{ opacity: 0, y: -10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0 }}
                    className="text-xs text-teal-400 mt-2 flex items-center gap-1"
                  >
                    <FaCheckCircle />
                    <span>You're subscribed!</span>
                  </motion.p>
                )}
              </AnimatePresence>
            </form>
          </div>
        </div>
      </div>

      <div className="border-t border-white/6">
        <div className="max-w-7xl mx-auto px-6 py-4 text-xs text-white/50 flex items-center justify-between">
          <div>© {new Date().getFullYear()} Varuna Marine Services B.V. All rights reserved.</div>
          <div className="text-white/50 flex gap-3">
            <Link to="/contact" className="hover:text-teal-300 transition-colors">Terms</Link>
            <span>•</span>
            <Link to="/contact" className="hover:text-teal-300 transition-colors">Privacy</Link>
            <span>•</span>
            <Link to="/testimonials" className="hover:text-teal-300 transition-colors">Certifications</Link>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
