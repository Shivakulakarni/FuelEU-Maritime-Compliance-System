import React, { useState, useEffect } from "react";
import { FaSearch, FaTimes } from "react-icons/fa";
import { useNavigate } from "react-router-dom";

const searchItems = [
  { title: "Routes Management", path: "/routes", keywords: "route ship vessel ghg emission" },
  { title: "Banking & Surplus", path: "/banking", keywords: "bank compliance balance credit" },
  { title: "Route Comparison", path: "/compare", keywords: "compare analysis baseline" },
  { title: "Pool Management", path: "/pooling", keywords: "pool alliance group" },
  { title: "Projects", path: "/projects", keywords: "project innovation technology" },
  { title: "Innovations", path: "/innovations", keywords: "innovation ai automation" },
  { title: "Testimonials", path: "/testimonials", keywords: "testimonial review feedback" },
  { title: "FAQ", path: "/faq", keywords: "faq questions answers help support frequently asked" },
  { title: "Contact Us", path: "/contact", keywords: "contact support help" },
];

interface QuickSearchProps {
  isOpen?: boolean;
  onClose?: () => void;
}

const QuickSearch: React.FC<QuickSearchProps> = ({ isOpen: externalIsOpen, onClose }) => {
  const [internalIsOpen, setInternalIsOpen] = useState(false);
  const [query, setQuery] = useState("");
  const navigate = useNavigate();

  const isOpen = externalIsOpen !== undefined ? externalIsOpen : internalIsOpen;
  const setIsOpen = onClose ? (value: boolean) => !value && onClose() : setInternalIsOpen;

  const filteredItems = searchItems.filter(
    (item) =>
      item.title.toLowerCase().includes(query.toLowerCase()) ||
      item.keywords.toLowerCase().includes(query.toLowerCase())
  );

  useEffect(() => {
    const handleKeyPress = (e: KeyboardEvent) => {
      if (e.ctrlKey && e.key === 'k') {
        e.preventDefault();
        if (onClose) {
          onClose();
        } else {
          setInternalIsOpen(true);
        }
      }
      if (e.key === 'Escape') {
        if (onClose) {
          onClose();
        } else {
          setInternalIsOpen(false);
        }
        setQuery("");
      }
    };

    window.addEventListener('keydown', handleKeyPress);
    return () => window.removeEventListener('keydown', handleKeyPress);
  }, [onClose]);

  const handleSelect = (path: string) => {
    navigate(path);
    if (onClose) {
      onClose();
    } else {
      setInternalIsOpen(false);
    }
    setQuery("");
  };

  const handleClose = () => {
    if (onClose) {
      onClose();
    } else {
      setInternalIsOpen(false);
    }
    setQuery("");
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-start justify-center pt-32 p-4">
      <div className="bg-white dark:bg-slate-800 rounded-2xl shadow-2xl max-w-2xl w-full overflow-hidden">
        <div className="flex items-center gap-3 p-4 border-b border-gray-200 dark:border-slate-700">
          <FaSearch className="text-gray-400" />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Quick search... (Ctrl+K)"
            className="flex-1 bg-transparent outline-none text-gray-900 dark:text-white placeholder-gray-400"
            autoFocus
          />
          <button
            onClick={handleClose}
            className="p-2 hover:bg-gray-100 dark:hover:bg-slate-700 rounded-lg transition"
          >
            <FaTimes className="text-gray-600 dark:text-gray-400" />
          </button>
        </div>

        <div className="max-h-96 overflow-y-auto">
          {filteredItems.length > 0 ? (
            filteredItems.map((item, index) => (
              <button
                key={index}
                onClick={() => handleSelect(item.path)}
                className="w-full text-left p-4 hover:bg-blue-50 dark:hover:bg-slate-700 transition-colors border-b border-gray-100 dark:border-slate-700 last:border-0"
              >
                <div className="font-semibold text-gray-900 dark:text-white">{item.title}</div>
                <div className="text-sm text-gray-500 dark:text-gray-400">{item.path}</div>
              </button>
            ))
          ) : (
            <div className="p-8 text-center text-gray-500 dark:text-gray-400">
              No results found for "{query}"
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default QuickSearch;
