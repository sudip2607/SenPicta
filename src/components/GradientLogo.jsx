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

      {/* Carefully traced irregular circular outline with organic brush strokes */}
      <path
        d="M 65,22 Q 75,19 85,18 Q 100,16 115,18 Q 130,19 140,22 Q 155,26 160,35
           Q 168,48 170,65 Q 172,80 171,95 Q 170,105 169,115
           Q 170,125 168,135 Q 165,155 160,165 Q 150,180 140,185
           Q 125,192 110,194 Q 100,195 90,194 Q 75,192 65,185
           Q 50,180 42,165 Q 32,150 30,135 Q 28,120 28,105
           Q 27,90 28,75 Q 30,55 35,40 Q 42,28 55,24 Q 60,22 65,22 Z"
        fill={`url(#logo-grad-${theme.name})`}
        stroke={`url(#logo-grad-${theme.name})`}
        strokeWidth="0.5"
      />

      {/* Top-left brush stroke irregularity */}
      <path
        d="M 68,20 Q 65,24 68,28"
        fill="none"
        stroke={`url(#logo-grad-${theme.name})`}
        strokeWidth="2"
        strokeLinecap="round"
        opacity="0.8"
      />

      {/* Top brush stroke detail */}
      <path
        d="M 100,16 Q 95,18 102,22"
        fill="none"
        stroke={`url(#logo-grad-${theme.name})`}
        strokeWidth="2"
        strokeLinecap="round"
        opacity="0.7"
      />

      {/* Top-right brush stroke */}
      <path
        d="M 138,24 Q 142,22 140,30"
        fill="none"
        stroke={`url(#logo-grad-${theme.name})`}
        strokeWidth="2"
        strokeLinecap="round"
        opacity="0.8"
      />

      {/* Right side brush stroke */}
      <path
        d="M 172,70 Q 174,80 170,90"
        fill="none"
        stroke={`url(#logo-grad-${theme.name})`}
        strokeWidth="2.5"
        strokeLinecap="round"
        opacity="0.75"
      />

      {/* Bottom-right brush stroke */}
      <path
        d="M 165,160 Q 162,170 170,175"
        fill="none"
        stroke={`url(#logo-grad-${theme.name})`}
        strokeWidth="2"
        strokeLinecap="round"
        opacity="0.8"
      />

      {/* Bottom brush stroke detail */}
      <path
        d="M 100,195 Q 90,192 108,197"
        fill="none"
        stroke={`url(#logo-grad-${theme.name})`}
        strokeWidth="2"
        strokeLinecap="round"
        opacity="0.7"
      />

      {/* Bottom-left brush stroke */}
      <path
        d="M 42,165 Q 32,160 38,175"
        fill="none"
        stroke={`url(#logo-grad-${theme.name})`}
        strokeWidth="2"
        strokeLinecap="round"
        opacity="0.8"
      />

      {/* Left side brush stroke */}
      <path
        d="M 28,80 Q 26,70 32,90"
        fill="none"
        stroke={`url(#logo-grad-${theme.name})`}
        strokeWidth="2.5"
        strokeLinecap="round"
        opacity="0.75"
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
