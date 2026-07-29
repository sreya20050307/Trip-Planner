import React from 'react';
import { Compass, Moon, Sun, BookMarked, Sparkles, RefreshCw, MapPin, Palette, Check } from 'lucide-react';
import { TripData, ThemePreset } from '../types';
import { THEME_CONFIGS } from '../lib/themeConfig';

interface HeaderProps {
  darkMode: boolean;
  setDarkMode: (val: boolean | ((prev: boolean) => boolean)) => void;
  themePreset: ThemePreset;
  setThemePreset: (preset: ThemePreset) => void;
  savedTrips: TripData[];
  onSelectSavedTrip: (trip: TripData) => void;
  onNewTrip: () => void;
  currentTrip: TripData | null;
}

export const Header: React.FC<HeaderProps> = ({
  darkMode,
  setDarkMode,
  themePreset,
  setThemePreset,
  savedTrips,
  onSelectSavedTrip,
  onNewTrip,
  currentTrip,
}) => {
  const currentThemeConfig = THEME_CONFIGS[themePreset] || THEME_CONFIGS.nord;

  return (
    <header className={`sticky top-0 z-30 ${currentThemeConfig.headerBg} backdrop-blur-md border-b border-slate-200/80 dark:border-slate-800/80 transition-colors`}>
      <div className="max-w-6xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between">
        {/* Logo and Brand */}
        <div className="flex items-center space-x-3 cursor-pointer" onClick={onNewTrip}>
          <div className={`w-10 h-10 rounded-2xl bg-gradient-to-tr ${currentThemeConfig.accentGradient} flex items-center justify-center text-white shadow-md transform hover:scale-105 transition-transform`}>
            <Compass className="w-6 h-6 animate-pulse" />
          </div>
          <div>
            <div className="flex items-center space-x-2">
              <span className="font-extrabold text-lg sm:text-xl tracking-tight text-slate-900 dark:text-white">
                Trip Planner <span className={currentThemeConfig.accentText}>AI</span>
              </span>
              <span className={`hidden sm:inline-flex items-center px-2 py-0.5 rounded-full text-[10px] font-semibold ${currentThemeConfig.badgeBg} ${currentThemeConfig.badgeText} border border-slate-200/50 dark:border-slate-800`}>
                <Sparkles className="w-3 h-3 mr-1" /> Gemini 3.6
              </span>
            </div>
            <p className="text-xs text-slate-500 dark:text-slate-400 hidden sm:block font-medium">
              Structured Travel Engine
            </p>
          </div>
        </div>

        {/* Center active trip pill indicator */}
        {currentTrip && (
          <div className="hidden lg:flex items-center space-x-2 px-3.5 py-1.5 rounded-full bg-slate-100 dark:bg-slate-800 text-xs text-slate-600 dark:text-slate-300 border border-slate-200 dark:border-slate-700">
            <MapPin className="w-3.5 h-3.5 text-blue-500" />
            <span className="font-semibold text-slate-900 dark:text-white truncate max-w-[180px]">
              {currentTrip.tripName}
            </span>
            <span className="text-slate-400">•</span>
            <span>{currentTrip.days?.length || 0} days</span>
          </div>
        )}

        {/* Right actions */}
        <div className="flex items-center space-x-2 sm:space-x-3">
          {/* Theme Preset Switcher */}
          <div className="relative group">
            <button
              type="button"
              className="inline-flex items-center space-x-1.5 text-xs sm:text-sm font-semibold px-3 py-1.5 rounded-xl bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-200 hover:bg-slate-200 dark:hover:bg-slate-700 transition-colors cursor-pointer"
              title="Change UI Visual Style"
            >
              <Palette className="w-4 h-4 text-purple-500" />
              <span className="hidden md:inline">{currentThemeConfig.name}</span>
            </button>

            <div className="absolute right-0 top-full mt-1 w-64 bg-white dark:bg-slate-800 rounded-2xl shadow-xl border border-slate-200 dark:border-slate-700 py-2 hidden group-hover:block group-focus-within:block z-50">
              <div className="px-3.5 py-1.5 text-[11px] font-bold text-slate-400 uppercase tracking-wider">
                Select Interface Style
              </div>
              <div className="divide-y divide-slate-100 dark:divide-slate-700/50">
                {Object.values(THEME_CONFIGS).map((theme) => {
                  const isActive = theme.id === themePreset;
                  return (
                    <button
                      key={theme.id}
                      onClick={() => setThemePreset(theme.id)}
                      className={`w-full text-left px-3.5 py-2.5 text-xs flex items-center justify-between hover:bg-slate-50 dark:hover:bg-slate-700/50 transition-colors cursor-pointer ${
                        isActive ? 'bg-blue-50/80 dark:bg-slate-700/80 font-bold' : ''
                      }`}
                    >
                      <div className="flex items-center space-x-2.5">
                        <span className="text-base">{theme.emoji}</span>
                        <div>
                          <div className="text-slate-900 dark:text-white font-semibold">{theme.name}</div>
                          <div className="text-[10px] text-slate-500 dark:text-slate-400 line-clamp-1">{theme.description}</div>
                        </div>
                      </div>
                      {isActive && <Check className="w-4 h-4 text-blue-600 dark:text-blue-400 flex-shrink-0" />}
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          {currentTrip && (
            <button
              onClick={onNewTrip}
              className="inline-flex items-center space-x-1.5 text-xs sm:text-sm font-semibold px-3 py-1.5 rounded-xl text-slate-700 dark:text-slate-200 bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 transition-colors cursor-pointer"
            >
              <RefreshCw className="w-3.5 h-3.5 text-blue-500" />
              <span className="hidden sm:inline">New Plan</span>
            </button>
          )}

          {/* Saved Trips Dropdown */}
          {savedTrips.length > 0 && (
            <div className="relative group">
              <button
                type="button"
                className="inline-flex items-center space-x-1.5 text-xs sm:text-sm font-semibold px-3 py-1.5 rounded-xl bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-200 hover:bg-slate-200 dark:hover:bg-slate-700 transition-colors cursor-pointer"
              >
                <BookMarked className="w-4 h-4 text-blue-600 dark:text-blue-400" />
                <span className="hidden sm:inline">Saved ({savedTrips.length})</span>
              </button>

              <div className="absolute right-0 top-full mt-1 w-64 bg-white dark:bg-slate-800 rounded-2xl shadow-xl border border-slate-200 dark:border-slate-700 py-2 hidden group-hover:block group-focus-within:block z-50">
                <div className="px-3.5 py-1.5 text-[11px] font-bold text-slate-400 uppercase tracking-wider">
                  Saved Trips
                </div>
                <div className="max-h-60 overflow-y-auto divide-y divide-slate-100 dark:divide-slate-700/50">
                  {savedTrips.map((trip, idx) => (
                    <button
                      key={idx}
                      onClick={() => onSelectSavedTrip(trip)}
                      className="w-full text-left px-3.5 py-2.5 text-xs sm:text-sm hover:bg-blue-50 dark:hover:bg-slate-700/50 text-slate-800 dark:text-slate-200 transition-colors cursor-pointer"
                    >
                      <div className="font-bold truncate">{trip.tripName}</div>
                      <div className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                        {trip.days?.length || 0} days {trip.destination ? `• ${trip.destination}` : ''}
                      </div>
                    </button>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* Dark Mode Toggle Switch */}
          <button
            onClick={() => setDarkMode((prev) => !prev)}
            aria-label="Toggle dark mode"
            className="p-2 rounded-xl bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-700 transition-all cursor-pointer focus:outline-none focus:ring-2 focus:ring-blue-500"
          >
            {darkMode ? <Sun className="w-5 h-5 text-amber-400" /> : <Moon className="w-5 h-5 text-slate-700" />}
          </button>
        </div>
      </div>
    </header>
  );
};


