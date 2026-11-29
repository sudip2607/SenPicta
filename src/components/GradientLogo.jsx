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
      style={{ filter: 'drop-shadow(0 2px 4px rgba(0,0,0,0.15))' }}
    >
      <defs>
        <linearGradient id={`logo-grad-${theme.name}`} x1="0%" y1="0%" x2="135%" y2="135%">
          <stop offset="0%" stopColor={color1} />
          <stop offset="100%" stopColor={color2} />
        </linearGradient>
      </defs>

      {/* Artistic brush stroke circle - irregular path for hand-drawn feel */}
      <path
        d="M 100,20 Q 160,15 165,65 Q 170,100 165,135 Q 160,185 100,180 Q 40,185 35,135 Q 30,100 35,65 Q 40,15 100,20"
        fill={`url(#logo-grad-${theme.name})`}
        stroke={`url(#logo-grad-${theme.name})`}
        strokeWidth="2"
        opacity="1"
      />

      {/* Camera icon - aperture */}
      <g transform="translate(100, 75)">
        {/* Camera body/frame */}
        <rect x="-18" y="-12" width="36" height="24" rx="2" fill="none" stroke="white" strokeWidth="1.5" />
        {/* Aperture circle */}
        <circle cx="0" cy="0" r="8" fill="none" stroke="white" strokeWidth="1.5" />
        {/* Aperture blades for detail */}
        <circle cx="0" cy="0" r="5" fill="white" opacity="0.7" />
        <path d="M 0,-5 L 4.3,-2.5 L 4.3,2.5 L 0,5 L -4.3,2.5 L -4.3,-2.5 Z" fill="white" opacity="0.3" />
      </g>

      {/* Text: SENPICTA - Main Brand */}
      <text
        x="100"
        y="138"
        textAnchor="middle"
        fontSize="22"
        fontWeight="600"
        fill="white"
        fontFamily="'Trebuchet MS', sans-serif"
        letterSpacing="1.5"
      >
        SENPICTA
      </text>

      {/* Tagline */}
      <text
        x="100"
        y="156"
        textAnchor="middle"
        fontSize="6.5"
        fill="white"
        opacity="0.95"
        fontFamily="'Trebuchet MS', sans-serif"
        letterSpacing="1"
      >
        STORIES IN LIGHT & SHADOW
      </text>
    </svg>
  );
}
