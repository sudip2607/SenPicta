import React, { useState } from 'react';
import { useTheme, themes } from '../contexts/ThemeContext';
import { Palette, ChevronDown } from 'lucide-react';

export default function ThemeSwitcher() {
  const { currentTheme, switchTheme } = useTheme();
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="relative">
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="flex items-center space-x-2 px-4 py-2 rounded-lg bg-slate-100 hover:bg-slate-200 transition-colors md:block hidden"
        title="Change website theme"
      >
        <Palette className="w-4 h-4" />
        <span className="text-sm font-medium">{themes[currentTheme].name}</span>
        <ChevronDown className="w-4 h-4" />
      </button>

      {isOpen && (
        <div className="absolute right-0 mt-2 w-64 bg-white rounded-xl shadow-xl border border-slate-200 z-50 p-4">
          <h3 className="text-sm font-semibold text-slate-900 mb-4 px-2">Choose Theme</h3>
          <div className="space-y-2">
            {Object.entries(themes).map(([key, theme]) => (
              <button
                key={key}
                onClick={() => {
                  switchTheme(key);
                  setIsOpen(false);
                }}
                className={`w-full text-left p-3 rounded-lg transition-all ${
                  currentTheme === key
                    ? 'bg-slate-100 border-2 border-blue-500'
                    : 'bg-slate-50 border border-slate-200 hover:border-slate-300'
                }`}
              >
                <div className="font-medium text-slate-900 text-sm">{theme.name}</div>
                <div className="text-xs text-slate-600 mt-1">{theme.description}</div>
                <div className="flex space-x-2 mt-2">
                  <div className="w-6 h-6 rounded" style={{ backgroundColor: theme.primary }}></div>
                  <div className="w-6 h-6 rounded" style={{ backgroundColor: theme.secondary }}></div>
                  <div className="w-6 h-6 rounded" style={{ backgroundColor: theme.accent }}></div>
                </div>
              </button>
            ))}
          </div>
        </div>
      )}

      {isOpen && (
        <div
          className="fixed inset-0 z-40"
          onClick={() => setIsOpen(false)}
        />
      )}
    </div>
  );
}
