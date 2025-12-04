import React from "react";
import { Link, useLocation } from "react-router-dom";
import { FaChevronRight, FaHome } from "react-icons/fa";

const Breadcrumb: React.FC = () => {
  const location = useLocation();
  const pathnames = location.pathname.split("/").filter((x) => x);

  if (pathnames.length === 0) return null;

  const formatLabel = (str: string) => {
    return str
      .split("-")
      .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
      .join(" ");
  };

  return (
    <nav className="flex items-center gap-2 text-sm text-gray-600 dark:text-gray-400 mb-6">
      <Link to="/" className="flex items-center gap-1 hover:text-teal-600 dark:hover:text-teal-400 transition">
        <FaHome />
        <span>Home</span>
      </Link>
      
      {pathnames.map((name, index) => {
        const routeTo = `/${pathnames.slice(0, index + 1).join("/")}`;
        const isLast = index === pathnames.length - 1;

        return (
          <React.Fragment key={name}>
            <FaChevronRight className="text-gray-400 dark:text-gray-600 text-xs" />
            {isLast ? (
              <span className="text-teal-600 dark:text-teal-400 font-medium">{formatLabel(name)}</span>
            ) : (
              <Link to={routeTo} className="hover:text-teal-600 dark:hover:text-teal-400 transition">
                {formatLabel(name)}
              </Link>
            )}
          </React.Fragment>
        );
      })}
    </nav>
  );
};

export default Breadcrumb;
