import React, { useEffect, useState } from "react";
import { FaWifi, FaCheckCircle, FaExclamationTriangle } from "react-icons/fa";

const NetworkStatus: React.FC = () => {
  const [isOnline, setIsOnline] = useState(navigator.onLine);
  const [showNotification, setShowNotification] = useState(false);

  useEffect(() => {
    const handleOnline = () => {
      setIsOnline(true);
      setShowNotification(true);
      setTimeout(() => setShowNotification(false), 3000);
    };

    const handleOffline = () => {
      setIsOnline(false);
      setShowNotification(true);
    };

    window.addEventListener('online', handleOnline);
    window.addEventListener('offline', handleOffline);

    return () => {
      window.removeEventListener('online', handleOnline);
      window.removeEventListener('offline', handleOffline);
    };
  }, []);

  if (!showNotification) return null;

  return (
    <div className="fixed top-24 right-6 z-50 animate-fadeIn">
      {isOnline ? (
        <div className="bg-green-50 dark:bg-green-900/30 border border-green-200 dark:border-green-800 rounded-lg p-4 shadow-lg flex items-center gap-3">
          <FaCheckCircle className="text-green-500 text-xl" />
          <div>
            <p className="font-semibold text-green-800 dark:text-green-200">Back Online</p>
            <p className="text-sm text-green-600 dark:text-green-300">Your connection has been restored</p>
          </div>
        </div>
      ) : (
        <div className="bg-orange-50 dark:bg-orange-900/30 border border-orange-200 dark:border-orange-800 rounded-lg p-4 shadow-lg flex items-center gap-3">
          <FaExclamationTriangle className="text-orange-500 text-xl" />
          <div>
            <p className="font-semibold text-orange-800 dark:text-orange-200">No Internet Connection</p>
            <p className="text-sm text-orange-600 dark:text-orange-300">Some features may be unavailable</p>
          </div>
        </div>
      )}
    </div>
  );
};

export default NetworkStatus;
