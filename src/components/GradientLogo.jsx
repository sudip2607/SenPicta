import React from 'react';
import { useTheme } from '../contexts/ThemeContext';

export default function GradientLogo({ className = 'w-10 h-10', hover = false }) {
  const { theme } = useTheme();

  return (
    <div 
      className={`relative ${className} ${hover ? 'hover:scale-110 transition-transform' : 'transition-all'} duration-300`}
      style={{
        backgroundImage: theme.gradientCSS,
        borderRadius: '50%',
        overflow: 'hidden',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        filter: 'drop-shadow(0 2px 4px rgba(0,0,0,0.1))'
      }}
    >
      {/* Light logo on top with blend mode to show gradient */}
      <img
        src="/senpicta-logo-light.png"
        alt="SenPicta Logo"
        className="w-full h-full object-contain"
        style={{
          mixBlendMode: 'multiply',
          filter: 'brightness(1.2)',
        }}
      />
    </div>
  );
}
