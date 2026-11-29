import React, { createContext, useContext, useState, useEffect } from 'react';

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
    hueRotate: 200,
    saturation: 1.2,
    brightness: 1,
  },
  horror: {
    name: 'Bold Red',
    description: 'Striking & impactful',
    primary: '#E7473C',
    secondary: '#FF6B54',
    accent: '#E7473C',
    background: '#F0F0F0',
    dark: '#1a1a1a',
    light: '#FFFFFF',
    text: '#1a1a1a',
    textMuted: '#666666',
    border: '#E7473C',
    gradient: 'from-red-500 to-red-600',
    gradientHover: 'from-red-600 to-red-700',
    gradientCSS: 'linear-gradient(135deg, #E7473C 0%, #FF6B54 100%)',
    hueRotate: 10,
    saturation: 1.3,
    brightness: 1,
  },
  luxury: {
    name: 'Luxury Blue',
    description: 'Elegant & prestige',
    primary: '#957C3D',
    secondary: '#D4A574',
    accent: '#957C3D',
    background: '#F5F3F0',
    dark: '#002349',
    light: '#FFFFFF',
    text: '#002349',
    textMuted: '#5C5C5C',
    border: '#957C3D',
    gradient: 'from-amber-700 to-yellow-600',
    gradientHover: 'from-amber-800 to-yellow-700',
    gradientCSS: 'linear-gradient(135deg, #002349 0%, #957C3D 50%, #D4A574 100%)',
    hueRotate: 220,
    saturation: 1.1,
    brightness: 1.1,
  },
  purple: {
    name: 'Luxury Purple',
    description: 'Refined & luxurious',
    primary: '#4F0341',
    secondary: '#8B4A7A',
    accent: '#4F0341',
    background: '#FAFAFA',
    dark: '#4F0341',
    light: '#FFFFFF',
    text: '#4F0341',
    textMuted: '#7A7A7A',
    border: '#E8D5E8',
    gradient: 'from-purple-600 to-purple-800',
    gradientHover: 'from-purple-700 to-purple-900',
    gradientCSS: 'linear-gradient(135deg, #FFFFFF 0%, #4F0341 100%)',
    hueRotate: 290,
    saturation: 1.2,
    brightness: 1,
  },
  vibrant: {
    name: 'Vibrant Modern',
    description: 'Bold & creative',
    primary: '#FF5841',
    secondary: '#C53678',
    accent: '#FF5841',
    background: '#FFFFFF',
    dark: '#1a1a1a',
    light: '#F5F5F5',
    text: '#1a1a1a',
    textMuted: '#666666',
    border: '#FF5841',
    gradient: 'from-orange-500 to-rose-500',
    gradientHover: 'from-orange-600 to-rose-600',
    gradientCSS: 'linear-gradient(135deg, #FF5841 0%, #C53678 100%)',
    hueRotate: 20,
    saturation: 1.3,
    brightness: 1,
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
