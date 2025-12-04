import React from "react";
import { motion } from "framer-motion";

interface LogoProps {
  className?: string;
  animate?: boolean;
}

const Logo: React.FC<LogoProps> = ({ className = "w-12 h-12", animate = true }) => {
  const logoContent = (
    <svg
      viewBox="0 0 300 300"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
    >
      <defs>
        {/* Premium Ocean Gradient */}
        <linearGradient id="oceanGrad" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#06B6D4" />
          <stop offset="50%" stopColor="#0891B2" />
          <stop offset="100%" stopColor="#0E7490" />
        </linearGradient>
        
        {/* Platinum Ship Gradient */}
        <linearGradient id="platinum" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#FFFFFF" />
          <stop offset="50%" stopColor="#F0F9FF" />
          <stop offset="100%" stopColor="#DBEAFE" />
        </linearGradient>

        {/* Gold Accent */}
        <linearGradient id="gold" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#FEF3C7" />
          <stop offset="50%" stopColor="#FDE047" />
          <stop offset="100%" stopColor="#FACC15" />
        </linearGradient>

        {/* Premium Glow */}
        <filter id="premiumGlow">
          <feGaussianBlur stdDeviation="3" result="blur"/>
          <feFlood floodColor="#06B6D4" floodOpacity="0.5"/>
          <feComposite in2="blur" operator="in" result="glow"/>
          <feMerge>
            <feMergeNode in="glow"/>
            <feMergeNode in="SourceGraphic"/>
          </feMerge>
        </filter>
        
        {/* Sharp Shadow */}
        <filter id="sharpShadow">
          <feDropShadow dx="0" dy="3" stdDeviation="4" floodColor="#000000" floodOpacity="0.3"/>
        </filter>
      </defs>

      {/* Premium Ocean Circle */}
      <circle cx="150" cy="150" r="140" fill="url(#oceanGrad)"/>
      
      {/* Luxury Border */}
      <circle cx="150" cy="150" r="135" fill="none" stroke="url(#gold)" strokeWidth="4" opacity="0.8"/>
      <circle cx="150" cy="150" r="125" fill="none" stroke="#FFFFFF" strokeWidth="1" opacity="0.4"/>

      {/* Iconic Ship Silhouette - Minimalist & Elegant */}
      <g filter="url(#premiumGlow)">
        {/* Main Vessel Body */}
        <path 
          d="M 90 160 L 150 140 L 210 160 L 200 180 L 100 180 Z" 
          fill="url(#platinum)" 
          stroke="#FFFFFF" 
          strokeWidth="3"
        />
        
        {/* Deck Structure */}
        <rect x="140" y="150" width="20" height="25" rx="2" fill="url(#gold)" stroke="#FFFFFF" strokeWidth="2"/>
        
        {/* Chimney/Funnel */}
        <rect x="145" y="145" width="10" height="8" rx="1" fill="#EF4444" stroke="#FFFFFF" strokeWidth="1.5"/>
        
        {/* Windows */}
        <circle cx="147" cy="160" r="2" fill="#0EA5E9"/>
        <circle cx="153" cy="160" r="2" fill="#0EA5E9"/>
      </g>

      {/* Dynamic Wave - Single Elegant Curve */}
      <path 
        d="M 40 190 Q 80 180, 120 190 T 200 190 Q 240 180, 260 190" 
        stroke="#FFFFFF" 
        strokeWidth="4" 
        fill="none" 
        strokeLinecap="round"
        opacity="0.9"
      />
      <path 
        d="M 50 200 Q 90 193, 130 200 T 210 200" 
        stroke="#FFFFFF" 
        strokeWidth="3" 
        fill="none" 
        strokeLinecap="round"
        opacity="0.6"
      />

      {/* Premium Compass Star - Center */}
      <g filter="url(#sharpShadow)">
        {/* Outer Ring */}
        <circle cx="150" cy="150" r="35" fill="none" stroke="url(#gold)" strokeWidth="3"/>
        
        {/* Star Points */}
        <path 
          d="M 150 120 L 155 140 L 175 145 L 160 150 L 165 170 L 150 160 L 135 170 L 140 150 L 125 145 L 145 140 Z" 
          fill="url(#gold)"
          stroke="#FFFFFF"
          strokeWidth="2"
        />
        
        {/* Center Jewel */}
        <circle cx="150" cy="150" r="8" fill="#0EA5E9" stroke="#FFFFFF" strokeWidth="2"/>
        <circle cx="150" cy="150" r="4" fill="#FFFFFF"/>
      </g>

      {/* Navigation Markers - Minimal */}
      <g opacity="0.8">
        {/* North */}
        <circle cx="150" cy="50" r="6" fill="url(#gold)" stroke="#FFFFFF" strokeWidth="2"/>
        <text x="150" y="40" textAnchor="middle" fill="#FFFFFF" fontSize="12" fontWeight="bold">N</text>
        
        {/* East */}
        <circle cx="250" cy="150" r="6" fill="#FFFFFF" stroke="url(#gold)" strokeWidth="2"/>
        
        {/* South */}
        <circle cx="150" cy="250" r="6" fill="#FFFFFF" stroke="url(#gold)" strokeWidth="2"/>
        
        {/* West */}
        <circle cx="50" cy="150" r="6" fill="#FFFFFF" stroke="url(#gold)" strokeWidth="2"/>
      </g>

      {/* Tech Dots - Subtle */}
      <g opacity="0.5">
        <circle cx="100" cy="100" r="3" fill="#FFFFFF"/>
        <circle cx="200" cy="100" r="3" fill="#FFFFFF"/>
        <circle cx="100" cy="200" r="3" fill="#FFFFFF"/>
        <circle cx="200" cy="200" r="3" fill="#FFFFFF"/>
      </g>
    </svg>
  );

  if (animate) {
    return (
      <motion.div
        whileHover={{ scale: 1.1, rotate: [0, -5, 5, 0] }}
        transition={{ duration: 0.6, ease: "easeInOut" }}
        className="inline-block"
      >
        {logoContent}
      </motion.div>
    );
  }

  return logoContent;
};

export default Logo;
