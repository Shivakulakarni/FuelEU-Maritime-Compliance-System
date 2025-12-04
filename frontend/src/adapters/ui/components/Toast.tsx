import React, { useEffect } from "react";
import { FaCheckCircle, FaExclamationCircle, FaInfoCircle, FaTimes } from "react-icons/fa";

interface ToastProps {
  message: string;
  type: "success" | "error" | "info";
  onClose: () => void;
  duration?: number;
}

const Toast: React.FC<ToastProps> = ({ message, type, onClose, duration = 3000 }) => {
  useEffect(() => {
    const timer = setTimeout(onClose, duration);
    return () => clearTimeout(timer);
  }, [duration, onClose]);

  const icons = {
    success: <FaCheckCircle className="text-green-500" />,
    error: <FaExclamationCircle className="text-red-500" />,
    info: <FaInfoCircle className="text-blue-500" />,
  };

  const colors = {
    success: "bg-green-50 border-green-200",
    error: "bg-red-50 border-red-200",
    info: "bg-blue-50 border-blue-200",
  };

  return (
    <div className={`${colors[type]} border rounded-lg p-4 shadow-lg flex items-center gap-3 min-w-[300px] max-w-md`}>
      <div className="text-xl">{icons[type]}</div>
      <p className="flex-1 text-gray-800 font-medium">{message}</p>
      <button onClick={onClose} className="text-gray-400 hover:text-gray-600">
        <FaTimes />
      </button>
    </div>
  );
};

export default Toast;
