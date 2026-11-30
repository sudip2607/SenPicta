import React, { createContext, useContext, useState, useEffect } from 'react';
import { LOGO_PATHS } from '../assets/logoPath';

const ThemeContext = createContext();

export const themes = {
  default: {
    name: 'Modern Blue',
    description: 'Professional & contemporary',
    primary: '#0ea5e9',
    secondary: '#14b8a6',
    accent: '#0ea5e9',
    background: '#f8fafc',
    dark: '#0f172a',
    light: '#f1f5f9',
    text: '#1e293b',
    textMuted: '#64748b',
    border: '#e2e8f0',
    gradient: 'from-blue-500 to-teal-500',
    gradientHover: 'from-blue-600 to-teal-600',
    gradientCSS: 'linear-gradient(135deg, #0ea5e9 0%, #14b8a6 100%)',
    gradientH: 'linear-gradient(to right, #0ea5e9 0%, #14b8a6 100%)',
    logoGradient: ['#0c4a6e', '#0ea5e9', '#14b8a6'],
  },
  horror: {
    name: 'Bold Red',
    description: 'Striking & impactful',
    primary: '#E7473C',
    secondary: '#2B2B33',
    accent: '#E7473C',
    background: '#F0F0F0',
    dark: '#1a1a1a',
    light: '#FFFFFF',
    text: '#1a1a1a',
    textMuted: '#666666',
    border: '#E7473C',
    gradient: 'from-red-500 to-red-600',
    gradientHover: 'from-red-600 to-red-700',
    gradientCSS: 'linear-gradient(135deg, #FF5A47 0%, #E7473C 35%, #8E1B2B 70%, #2B2B33 100%)',
    gradientH: 'linear-gradient(to right, #FF5A47 0%, #E7473C 35%, #8E1B2B 70%, #2B2B33 100%)',
    logoGradient: ['#2B2B33', '#C62E3A', '#FF5A47'],
  },
  luxury: {
    name: 'Luxury Blue',
    description: 'Elegant & prestige',
    primary: '#0B2A5B',
    secondary: '#C9A24D',
    accent: '#957C3D',
    background: '#F5F3F0',
    dark: '#002349',
    light: '#FFFFFF',
    text: '#002349',
    textMuted: '#5C5C5C',
    border: '#957C3D',
    gradient: 'from-amber-700 to-yellow-600',
    gradientHover: 'from-amber-800 to-yellow-700',
    gradientCSS: 'linear-gradient(135deg, #3A5A98 0%, #5F72AA 30%, #B7805F 50%, #C9935F 70%, #E0BF73 100%)',
    gradientH: 'linear-gradient(to right, #3A5A98 0%, #5F72AA 30%, #B7805F 50%, #C9935F 70%, #E0BF73 100%)',
    logoGradient: ['#3F5E9C', '#B7805F', '#DDB96E'],
  },
  purple: {
    name: 'Luxury Purple',
    description: 'Refined & luxurious',
    primary: '#4F0341',
    secondary: '#E8908C',
    accent: '#4F0341',
    background: '#FAFAFA',
    dark: '#4F0341',
    light: '#FFFFFF',
    text: '#4F0341',
    textMuted: '#7A7A7A',
    border: '#E8D5E8',
    gradient: 'from-purple-600 to-purple-800',
    gradientHover: 'from-purple-700 to-purple-900',
    gradientCSS: 'linear-gradient(135deg, #3A0230 0%, #4F0341 25%, #A23A8F 65%, #E8908C 100%)',
    gradientH: 'linear-gradient(to right, #3A0230 0%, #4F0341 25%, #A23A8F 65%, #E8908C 100%)',
    logoGradient: ['#3A0230', '#A23A8F', '#E8908C'],
  },
  vibrant: {
    name: 'Vibrant Modern',
    description: 'Bold & creative',
    primary: '#FF5841',
    secondary: '#7C3AED',
    accent: '#FF5841',
    background: '#FFFFFF',
    dark: '#1a1a1a',
    light: '#F5F5F5',
    text: '#1a1a1a',
    textMuted: '#666666',
    border: '#FF5841',
    gradient: 'from-orange-500 to-rose-500',
    gradientHover: 'from-orange-600 to-rose-600',
    gradientCSS: 'linear-gradient(135deg, #FF8A3D 0%, #FF5841 30%, #D6336C 65%, #7C3AED 100%)',
    gradientH: 'linear-gradient(to right, #FF8A3D 0%, #FF5841 30%, #D6336C 65%, #7C3AED 100%)',
    logoGradient: ['#FF8A3D', '#D6336C', '#7C3AED'],
  }
};

export function ThemeProvider({ children }) {
  const [currentTheme, setCurrentTheme] = useState('default');

  useEffect(() => {
    const saved = localStorage.getItem('senpicta-theme');
    if (saved && themes[saved]) {
      setCurrentTheme(saved);
    }
  }, []);

  const switchTheme = (themeName) => {
    if (themes[themeName]) {
      setCurrentTheme(themeName);
      localStorage.setItem('senpicta-theme', themeName);
    }
  };

  const theme = themes[currentTheme];

  useEffect(() => {
    let cancelled = false;
    const [from, mid, to] = theme.logoGradient;
    const paths = LOGO_PATHS.map((path) => `<path d="${path}"/>`).join('');
    const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 2932 2872">
      <defs><linearGradient id="gradient" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0" stop-color="${from}"/>
        <stop offset="0.55" stop-color="${mid}"/>
        <stop offset="1" stop-color="${to}"/>
      </linearGradient></defs>
      <g transform="translate(0,2872) scale(0.1,-0.1)" fill="url(#gradient)" fill-rule="evenodd">${paths}</g>
    </svg>`;
    const image = new Image();
    image.onload = () => {
      if (cancelled) return;
      const canvas = document.createElement('canvas');
      canvas.width = 128;
      canvas.height = 128;
      const context = canvas.getContext('2d');
      if (!context) {
        console.error('Unable to create the theme favicon.');
        return;
      }
      context.drawImage(image, 0, 0, canvas.width, canvas.height);
      const favicon = document.querySelector('link[rel="icon"]');
      if (favicon) favicon.href = canvas.toDataURL('image/png');
    };
    image.onerror = () => {
      if (!cancelled) console.error('Unable to load the theme favicon.');
    };
    image.src = `data:image/svg+xml;charset=utf-8,${encodeURIComponent(svg)}`;
    return () => { cancelled = true; };
  }, [theme]);

  return (
    <ThemeContext.Provider value={{ theme, currentTheme, switchTheme, themes }}>
      {children}
    </ThemeContext.Provider>
  );
}

export function useTheme() {
  const context = useContext(ThemeContext);
  if (!context) {
    throw new Error('useTheme must be used within ThemeProvider');
  }
  return context;
}
