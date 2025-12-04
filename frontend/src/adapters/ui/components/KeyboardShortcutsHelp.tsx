import React, { useState, useEffect } from "react";
import { FaKeyboard, FaTimes } from "react-icons/fa";

const shortcuts = [
  { keys: "Ctrl + K", description: "Quick search" },
  { keys: "Ctrl + /", description: "Toggle shortcuts help" },
  { keys: "Ctrl + D", description: "Toggle dark mode" },
  { keys: "Alt + H", description: "Go to home" },
  { keys: "Alt + R", description: "Go to routes" },
  { keys: "Alt + C", description: "Go to contact" },
  { keys: "Esc", description: "Close modals" },
];

const KeyboardShortcutsHelp: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    const handleKeyPress = (e: KeyboardEvent) => {
      if (e.ctrlKey && e.key === '/') {
        e.preventDefault();
        setIsOpen(!isOpen);
      }
      if (e.key === 'Escape' && isOpen) {
        setIsOpen(false);
      }
    };

    window.addEventListener('keydown', handleKeyPress);
    return () => window.removeEventListener('keydown', handleKeyPress);
  }, [isOpen]);

  if (!isOpen) {
    return (
      <button
        onClick={() => setIsOpen(true)}
        className="fixed bottom-8 left-8 z-40 bg-gradient-to-r from-purple-500 to-pink-500 text-white p-3 rounded-full shadow-lg hover:shadow-xl transition-all hover:scale-110"
        aria-label="Keyboard shortcuts"
      >
        <FaKeyboard className="text-lg" />
      </button>
    );
  }

  return (
    <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4">
      <div className="bg-white dark:bg-slate-800 rounded-2xl shadow-2xl max-w-md w-full p-6">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-2xl font-bold text-gray-900 dark:text-white flex items-center gap-2">
            <FaKeyboard className="text-purple-500" />
            Keyboard Shortcuts
          </h3>
          <button
            onClick={() => setIsOpen(false)}
            className="p-2 hover:bg-gray-100 dark:hover:bg-slate-700 rounded-lg transition"
          >
            <FaTimes className="text-gray-600 dark:text-gray-400" />
          </button>
        </div>

        <div className="space-y-3">
          {shortcuts.map((shortcut, index) => (
            <div
              key={index}
              className="flex items-center justify-between p-3 bg-gray-50 dark:bg-slate-700 rounded-lg"
            >
              <span className="text-gray-700 dark:text-gray-300">{shortcut.description}</span>
              <kbd className="px-3 py-1 bg-white dark:bg-slate-600 border border-gray-300 dark:border-slate-500 rounded shadow-sm text-sm font-mono text-gray-800 dark:text-gray-200">
                {shortcut.keys}
              </kbd>
            </div>
          ))}
        </div>

        <p className="mt-4 text-sm text-gray-500 dark:text-gray-400 text-center">
          Press <kbd className="px-2 py-1 bg-gray-100 dark:bg-slate-700 rounded text-xs">Ctrl + /</kbd> to toggle this panel
        </p>
      </div>
    </div>
  );
};

export default KeyboardShortcutsHelp;
