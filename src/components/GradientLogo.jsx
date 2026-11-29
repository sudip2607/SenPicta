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

      {/* Artistic brush stroke outline - irregular wavy edges */}
      <path
        d="M 50,30 Q 55,25 65,22 Q 80,18 100,15 Q 120,18 135,22 Q 145,25 150,30 
           Q 160,45 165,65 Q 168,85 170,100 Q 168,115 165,135 
           Q 160,155 150,170 Q 145,175 135,178 Q 120,182 100,185 Q 80,182 65,178 
           Q 55,175 50,170 Q 40,155 35,135 Q 32,115 30,100 Q 32,85 35,65 Q 40,45 50,30 Z"
        fill={`url(#logo-grad-${theme.name})`}
        stroke={`url(#logo-grad-${theme.name})`}
        strokeWidth="1"
      />

      {/* Rough brush stroke edges for top-left */}
      <path
        d="M 55,28 Q 52,32 54,36 Q 56,32 60,30"
        fill="none"
        stroke={`url(#logo-grad-${theme.name})`}
        strokeWidth="1.5"
        strokeLinecap="round"
      />

      {/* Rough brush stroke edges for top-right */}
      <path
        d="M 145,28 Q 148,32 146,36 Q 144,32 140,30"
        fill="none"
        stroke={`url(#logo-grad-${theme.name})`}
        strokeWidth="1.5"
        strokeLinecap="round"
      />

      {/* Rough brush stroke edges for bottom-left */}
      <path
        d="M 45,170 Q 42,165 44,160 Q 46,165 50,168"
        fill="none"
        stroke={`url(#logo-grad-${theme.name})`}
        strokeWidth="1.5"
        strokeLinecap="round"
      />

      {/* Rough brush stroke edges for bottom-right */}
      <path
        d="M 155,170 Q 158,165 156,160 Q 154,165 150,168"
        fill="none"
        stroke={`url(#logo-grad-${theme.name})`}
        strokeWidth="1.5"
        strokeLinecap="round"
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
