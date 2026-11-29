import React, { useState } from 'react';
import { useTheme, themes } from '../contexts/ThemeContext';

export default function ThemeSwitcher() {
  const { currentTheme, switchTheme, theme } = useTheme();
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="relative">
      <button
        onClick={() => setIsOpen(!isOpen)}
        aria-label="Change color theme"
        title="Change color theme"
        style={{ backgroundImage: theme.gradientCSS }}
        className="block w-5 h-5 p-0 border-0 rounded-full ring-2 ring-white shadow-sm opacity-80 hover:opacity-100 hover:scale-110 transition-all"
      />

      {isOpen && (
        <>
          <div className="fixed inset-0 z-40" onClick={() => setIsOpen(false)} />
          <div className="absolute right-0 top-full mt-3 z-50 flex items-center gap-2 p-2 bg-white rounded-full shadow-lg border border-slate-200">
            {Object.entries(themes).map(([key, t]) => (
              <button
                key={key}
                onClick={() => {
                  switchTheme(key);
                  setIsOpen(false);
                }}
                aria-label={t.name}
                title={t.name}
                style={{ backgroundImage: t.gradientCSS }}
                className={`w-6 h-6 p-0 border-0 rounded-full transition-transform hover:scale-110 ${
                  currentTheme === key ? 'ring-2 ring-offset-2 ring-slate-800' : ''
                }`}
              />
            ))}
          </div>
        </>
      )}
    </div>
  );
}
