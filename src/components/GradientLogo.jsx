import React from 'react';
import { useTheme } from '../contexts/ThemeContext';

export default function GradientLogo({ className = 'w-10 h-10', hover = false }) {
  const { theme } = useTheme();

  return (
    <div 
      className={`relative ${className} rounded-lg flex items-center justify-center transition-all duration-300 ${hover ? 'hover:scale-110' : ''}`}
      style={{
        backgroundImage: theme.gradientCSS
      }}
    >
      <img
        src="/senpicta-logo.png"
        alt="SenPicta Logo"
        className="w-full h-full object-contain p-1"
      />
    </div>
  );
}
