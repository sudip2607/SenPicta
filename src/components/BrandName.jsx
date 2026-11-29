import React from 'react';
import { useTheme } from '../contexts/ThemeContext';

const brandFont = { fontFamily: "'Josefin Sans', sans-serif" };

export default function BrandName() {
  const { theme } = useTheme();

  return (
    <div className="flex flex-col leading-none" style={brandFont}>
      <span
        style={{ color: theme.text }}
        className="text-lg font-light uppercase tracking-[0.26em] transition-colors duration-500"
      >
        SenPicta
      </span>
      <span
        style={{ color: theme.textMuted }}
        className="mt-1.5 whitespace-nowrap text-[0.5rem] font-normal uppercase tracking-[0.16em] transition-colors duration-500"
      >
        Stories in Light &amp; Shadow
      </span>
    </div>
  );
}
