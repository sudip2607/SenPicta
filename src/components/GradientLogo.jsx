import React from 'react';
import { useTheme } from '../contexts/ThemeContext';
import { LOGO_PATHS } from '../assets/logoPath';

export default function GradientLogo({ className = 'w-12 h-12', hover = false }) {
  const { theme } = useTheme();
  const [from, mid, to] = theme.logoGradient;

  return (
    <svg
      viewBox="0 0 2932 2872"
      role="img"
      aria-label="SenPicta - Stories in Light & Shadow"
      className={`${className} shrink-0 transition-transform duration-300 ${hover ? 'hover:scale-110' : ''}`}
    >
      <defs>
        <linearGradient id="senpicta-logo-gradient" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor={from} />
          <stop offset="0.55" stopColor={mid} />
          <stop offset="1" stopColor={to} />
        </linearGradient>
      </defs>
      <g transform="translate(0,2872) scale(0.1,-0.1)" fill="url(#senpicta-logo-gradient)" fillRule="evenodd">
        {LOGO_PATHS.map((d, i) => (
          <path key={i} d={d} />
        ))}
      </g>
    </svg>
  );
}
