import React from "react";
import Navbar from "./Navbar";
import Footer from "./Footer";

interface LayoutProps {
  children: React.ReactNode;
}

const Layout: React.FC<LayoutProps> = ({ children }) => {
  return (
    <div className="relative min-h-screen">
      <Navbar />
      <main className="pt-[100px] px-4 md:px-8 pb-16">{children}</main>
      <Footer />
    </div>
  );
};

export default Layout;
