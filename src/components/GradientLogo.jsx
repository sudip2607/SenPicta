import React from 'react';
import { useTheme } from '../contexts/ThemeContext';

export default function GradientLogo({ className = 'w-10 h-10', hover = false }) {
  const { theme } = useTheme();
  
  // Extract colors from gradient
  const gradientMatch = theme.gradientCSS.match(/#[0-9A-Fa-f]{6}/g);
  const color1 = gradientMatch?.[0] || theme.primary;
  const color2 = gradientMatch?.[1] || theme.secondary;

  return (
    <svg
      viewBox="0 0 200 200"
      className={`${className} ${hover ? 'hover:scale-110 transition-transform' : 'transition-all'} duration-300`}
      style={{ filter: 'drop-shadow(0 2px 4px rgba(0,0,0,0.1))' }}
    >
      <defs>
        <linearGradient id={`logo-grad-${Date.now()}`} x1="0%" y1="0%" x2="135%" y2="135%">
          <stop offset="0%" stopColor={color1} />
          <stop offset="100%" stopColor={color2} />
        </linearGradient>
      </defs>

      {/* Circle background with gradient */}
      <circle cx="100" cy="100" r="95" fill={`url(#logo-grad-${Date.now()})`} />

      {/* Camera icon - aperture */}
      <g transform="translate(100, 85)">
        {/* Camera body */}
        <rect x="-20" y="-15" width="40" height="30" rx="3" fill="none" stroke="white" strokeWidth="2" />
        {/* Aperture circle */}
        <circle cx="0" cy="0" r="10" fill="none" stroke="white" strokeWidth="2" />
        {/* Aperture blades */}
        <circle cx="0" cy="0" r="6" fill="white" opacity="0.8" />
        <path d="M 0,-6 L 5,-3 L 5,3 L 0,6 L -5,3 L -5,-3 Z" fill="white" opacity="0.4" />
      </g>

      {/* Text: SENPICTA */}
      <text
        x="100"
        y="140"
        textAnchor="middle"
        fontSize="28"
        fontWeight="600"
        fill="white"
        fontFamily="'Trebuchet MS', sans-serif"
        letterSpacing="2"
      >
        SENPICTA
      </text>

      {/* Tagline */}
      <text
        x="100"
        y="162"
        textAnchor="middle"
        fontSize="8"
        fill="white"
        opacity="0.9"
        fontFamily="'Trebuchet MS', sans-serif"
        letterSpacing="1.5"
      >
        STORIES IN LIGHT & SHADOW
      </text>
    </svg>
  );
}
