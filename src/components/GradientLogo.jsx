import React from 'react';
import { useTheme } from '../contexts/ThemeContext';

export default function GradientLogo({ className = 'w-10 h-10', hover = false }) {
  const { theme } = useTheme();

  return (
    <div 
      className={`relative ${className} ${hover ? 'hover:scale-110 transition-transform' : 'transition-all'} duration-300 inline-flex items-center justify-center`}
    >
      {/* SVG Gradient Circle Background */}
      <svg
        viewBox="0 0 100 100"
        className="absolute inset-0 w-full h-full"
        style={{ filter: 'drop-shadow(0 2px 4px rgba(0,0,0,0.15))' }}
      >
        <defs>
          <linearGradient id={`logoBg-${theme.name}`} x1="0%" y1="0%" x2="135%" y2="135%">
            <stop offset="0%" stopColor={theme.primary} />
            <stop offset="100%" stopColor={theme.secondary} />
          </linearGradient>
        </defs>
        <circle cx="50" cy="50" r="48" fill={`url(#logoBg-${theme.name})`} />
      </svg>

      {/* Logo Image with Screen Blend Mode */}
      <img
        src="/senpicta-logo.png"
        alt="SenPicta Logo"
        className="relative z-10 w-full h-full object-contain"
        style={{
          mixBlendMode: 'screen',
          filter: 'brightness(1.1) contrast(1.1)',
        }}
      />
    </div>
  );
}
