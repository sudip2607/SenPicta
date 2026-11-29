import React from 'react';
import { useTheme } from '../contexts/ThemeContext';

export default function GradientLogo({ className = 'w-10 h-10', hover = false }) {
  const { theme } = useTheme();

  return (
    <img
      src="/senpicta-logo.png"
      alt="SenPicta Logo"
      className={`${className} object-contain transition-all duration-300 ${hover ? 'hover:scale-110' : ''}`}
      style={{
        filter: `drop-shadow(0 0 2px ${theme.primary}30) drop-shadow(0 0 4px ${theme.secondary}20)`,
      }}
    />
  );
}
