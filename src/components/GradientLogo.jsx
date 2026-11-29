import React from 'react';
import { useTheme } from '../contexts/ThemeContext';

export default function GradientLogo({ className = 'w-10 h-10', hover = false }) {
  const { theme } = useTheme();
  
  // Parse gradient CSS to extract colors
  const gradientMatch = theme.gradientCSS.match(/#[0-9A-Fa-f]{6}/g);
  const color1 = gradientMatch?.[0] || theme.primary;
  const color2 = gradientMatch?.[1] || theme.secondary;

  return (
    <div className={`relative ${className} ${hover ? 'hover:scale-110 transition-transform' : ''}`}>
      <svg
        viewBox="0 0 40 40"
        className="absolute inset-0 w-full h-full"
        style={{ transition: 'filter 300ms ease-in-out' }}
      >
        <defs>
          <linearGradient id={`grad-${Date.now()}`} x1="0%" y1="0%" x2="135%" y2="135%">
            <stop offset="0%" stopColor={color1} />
            <stop offset="100%" stopColor={color2} />
          </linearGradient>
        </defs>
        <rect width="40" height="40" fill={`url(#grad-${Date.now()})`} />
      </svg>
      <img
        src="/senpicta-logo.png"
        alt="SenPicta Logo"
        className="relative z-10 w-full h-full object-contain"
        style={{
          filter: 'invert(1) brightness(0.9)',
        }}
      />
    </div>
  );
}
