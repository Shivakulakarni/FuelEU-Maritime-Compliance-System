import React, { useState } from "react";
import { Link, NavLink, useNavigate, useLocation } from "react-router-dom";
import { FaBars, FaMoon, FaSun, FaBell, FaSearch, FaTimes, FaRocket } from "react-icons/fa";
import { motion, AnimatePresence } from "framer-motion";
import { useTheme } from "../context/ThemeContext";
import QuickSearch from "./QuickSearch";
import Logo from "./Logo";

const navItems = [
  { to: "/", label: "Home" },
  { to: "/#services", label: "Services", isAnchor: true },
  { to: "/routes", label: "Routes" },
  { to: "/compare", label: "Compare" },
  { to: "/banking", label: "Banking" },
  { to: "/pooling", label: "Pooling" },
  { to: "/innovations", label: "Innovations" },
  { to: "/testimonials", label: "Testimonials" },
  { to: "/contact", label: "Contact" },
];

const Navbar: React.FC = () => {
  const { isDark, toggleTheme } = useTheme();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [notificationsOpen, setNotificationsOpen] = useState(false);
  const [hasNewNotifications, setHasNewNotifications] = useState(true);
  const [searchOpen, setSearchOpen] = useState(false);
  const navigate = useNavigate();
  const location = useLocation();

  const notifications = [
    { id: 1, text: "New route optimization available", time: "2m ago", type: "success" },
    { id: 2, text: "System update completed", time: "1h ago", type: "info" },
    { id: 3, text: "Q4 compliance report ready", time: "3h ago", type: "warning" },
  ];

  const handleNavClick = (e: React.MouseEvent, item: typeof navItems[0]) => {
    if (item.isAnchor) {
      e.preventDefault();
      if (location.pathname !== "/") {
        navigate("/");
        setTimeout(() => {
          document.getElementById("services")?.scrollIntoView({ behavior: "smooth" });
        }, 100);
      } else {
        document.getElementById("services")?.scrollIntoView({ behavior: "smooth" });
      }
    }
  };

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-gradient-to-r from-blue-600 via-blue-500 to-cyan-500 dark:from-slate-800 dark:via-slate-900 dark:to-slate-800 shadow-lg transition-colors">
      <div className="max-w-7xl mx-auto px-6">
        <div className="px-4 py-4 flex items-center justify-between gap-4 h-[100px]">
          {/* Left: Brand */}
          <Link to="/" className="flex items-center gap-3 group">
            <Logo className="w-12 h-12" animate={true} />
            <div className="leading-tight">
              <div className="text-lg font-bold bg-gradient-to-r from-cyan-400 via-teal-300 to-blue-400 bg-clip-text text-transparent group-hover:from-cyan-300 group-hover:via-teal-200 group-hover:to-blue-300 transition-all duration-300">Varuna Marine Services</div>
              <div className="text-xs text-white/80 flex items-center gap-1">
                <FaRocket className="text-[10px]" />
                <span>Smart Sustainable Shipping</span>
              </div>
            </div>
          </Link>

          {/* Center: Nav (hidden on small screens) */}
          <nav className="hidden lg:flex gap-6 items-center">
            {navItems.map((item) => (
              item.isAnchor ? (
                <a
                  key={item.label}
                  href={item.to}
                  onClick={(e) => handleNavClick(e, item)}
                  className="relative text-sm font-medium text-white/90 hover:text-white transition-all cursor-pointer"
                >
                  <span className="group relative">
                    {item.label}
                    <span className="absolute left-0 -bottom-1 w-0 h-[2px] bg-white transition-all group-hover:w-full"></span>
                  </span>
                </a>
              ) : (
                <NavLink
                  key={item.label}
                  to={item.to}
                  className={({ isActive }) =>
                    `relative text-sm font-medium transition-all ${
                      isActive ? "text-white font-semibold" : "text-white/90 hover:text-white"
                    }`
                  }
                >
                  <span className="group relative">
                    {item.label}
                    <span className="absolute left-0 -bottom-1 w-0 h-[2px] bg-white transition-all group-hover:w-full"></span>
                  </span>
                </NavLink>
              )
            ))}
          </nav>

          {/* Right: Actions */}
          <div className="flex items-center gap-3">
            {/* Search Icon */}
            <button
              onClick={() => setSearchOpen(true)}
              className="hidden md:block p-2 rounded-lg bg-white/20 hover:bg-white/30 transition-all"
              aria-label="Search"
              title="Quick Search (Ctrl+K)"
            >
              <FaSearch className="text-white text-lg" />
            </button>

            {/* Notifications */}
            <div className="relative hidden md:block">
              <button
                onClick={() => {
                  setNotificationsOpen(!notificationsOpen);
                  setHasNewNotifications(false);
                }}
                className="p-2 rounded-lg bg-white/20 hover:bg-white/30 transition-all relative"
                aria-label="Notifications"
              >
                <FaBell className="text-white text-lg" />
                {hasNewNotifications && (
                  <span className="absolute top-1 right-1 w-2 h-2 bg-red-500 rounded-full animate-pulse"></span>
                )}
              </button>
              
              <AnimatePresence>
                {notificationsOpen && (
                  <motion.div
                    initial={{ opacity: 0, y: -10, scale: 0.95 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: -10, scale: 0.95 }}
                    transition={{ duration: 0.2 }}
                    className="absolute right-0 mt-3 w-80 bg-white dark:bg-slate-800 rounded-xl shadow-2xl border border-gray-200 dark:border-slate-700 overflow-hidden"
                  >
                    <div className="p-4 border-b border-gray-200 dark:border-slate-700 bg-gradient-to-r from-blue-50 to-cyan-50 dark:from-slate-700 dark:to-slate-700">
                      <h3 className="font-semibold text-gray-900 dark:text-white">Notifications</h3>
                      <p className="text-xs text-gray-600 dark:text-gray-400 mt-1">You have {notifications.length} new updates</p>
                    </div>
                    <div className="max-h-96 overflow-y-auto">
                      {notifications.map((notif) => (
                        <div
                          key={notif.id}
                          className="p-4 border-b border-gray-100 dark:border-slate-700 hover:bg-gray-50 dark:hover:bg-slate-700/50 cursor-pointer transition-colors"
                        >
                          <div className="flex items-start gap-3">
                            <div className={`w-2 h-2 rounded-full mt-2 ${
                              notif.type === 'success' ? 'bg-green-500' :
                              notif.type === 'warning' ? 'bg-yellow-500' :
                              'bg-blue-500'
                            }`}></div>
                            <div className="flex-1">
                              <p className="text-sm text-gray-900 dark:text-white">{notif.text}</p>
                              <p className="text-xs text-gray-500 dark:text-gray-400 mt-1">{notif.time}</p>
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                    <div className="p-3 text-center border-t border-gray-200 dark:border-slate-700">
                      <button className="text-sm text-blue-600 dark:text-cyan-400 font-semibold hover:underline">
                        View All Notifications
                      </button>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {/* Theme Toggle */}
            <button
              onClick={toggleTheme}
              className="p-2 rounded-lg bg-white/20 hover:bg-white/30 transition-all"
              aria-label="Toggle theme"
            >
              {isDark ? (
                <FaSun className="text-yellow-300 text-lg" />
              ) : (
                <FaMoon className="text-white text-lg" />
              )}
            </button>

            {/* Mobile Menu Toggle */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="lg:hidden p-2 rounded-lg bg-white/20 hover:bg-white/30 transition-all"
              aria-label="Toggle menu"
            >
              {mobileMenuOpen ? (
                <FaTimes className="text-white text-xl" />
              ) : (
                <FaBars className="text-white text-xl" />
              )}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3 }}
            className="lg:hidden bg-white/95 dark:bg-slate-900/95 backdrop-blur-xl border-t border-white/20 dark:border-slate-700 shadow-2xl"
          >
            <nav className="max-w-7xl mx-auto px-6 py-6 space-y-2">
              {navItems.map((item) => (
                item.isAnchor ? (
                  <a
                    key={item.label}
                    href={item.to}
                    onClick={(e) => {
                      handleNavClick(e, item);
                      setMobileMenuOpen(false);
                    }}
                    className="block px-4 py-3 rounded-lg font-medium transition-all text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-slate-800 cursor-pointer"
                  >
                    {item.label}
                  </a>
                ) : (
                  <NavLink
                    key={item.label}
                    to={item.to}
                    onClick={() => setMobileMenuOpen(false)}
                    className={({ isActive }) =>
                      `block px-4 py-3 rounded-lg font-medium transition-all ${
                        isActive
                          ? "bg-gradient-to-r from-blue-500 to-cyan-500 text-white shadow-lg"
                          : "text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-slate-800"
                      }`
                    }
                  >
                    {item.label}
                  </NavLink>
                )
              ))}
            </nav>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Quick Search Modal */}
      {searchOpen && <QuickSearch isOpen={searchOpen} onClose={() => setSearchOpen(false)} />}
    </header>
  );
};

export default Navbar;
