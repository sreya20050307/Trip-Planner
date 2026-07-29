import React, { useState } from 'react';
import {
  Compass,
  Sparkles,
  Plus,
  BookMarked,
  Palette,
  Check,
  Sun,
  Moon,
  Send,
  Sliders,
  Zap,
  MapPin,
  Trash2,
  ChevronRight,
  X,
  Menu,
} from 'lucide-react';
import { TripData, ThemePreset } from '../types';
import { THEME_CONFIGS } from '../lib/themeConfig';

interface SidebarProps {
  darkMode: boolean;
  setDarkMode: (val: boolean | ((prev: boolean) => boolean)) => void;
  themePreset: ThemePreset;
  setThemePreset: (preset: ThemePreset) => void;
  savedTrips: TripData[];
  onSelectSavedTrip: (trip: TripData) => void;
  onNewTrip: () => void;
  onDeleteSavedTrip?: (index: number) => void;
  currentTrip: TripData | null;
  onSubmitPrompt: (prompt: string) => void;
  isLoading: boolean;
}

const PRESET_PROMPTS = [
  '3 Days in Tokyo exploring tsukiji ramen, Akihabara tech & Senso-ji',
  '4 Days in Rome: Vatican, Colosseum & pasta workshop',
  'Weekend road trip to Carmel & Big Sur with scenic coastal stops',
  '5 Days in Paris for art lovers: Louvre, Orsay & bistros',
];

const QUICK_CHIPS = [
  { label: '🍣 Foodie', append: ' focused on famous local food and hidden culinary gems' },
  { label: '🏛️ Art & Culture', append: ' with museum visits and historic landmarks' },
  { label: '🌲 Nature', append: ' incorporating scenic parks and outdoor walks' },
  { label: '⚡ Highlights', append: ' packed with top rated photo spots and attractions' },
];

export const Sidebar: React.FC<SidebarProps> = ({
  darkMode,
  setDarkMode,
  themePreset,
  setThemePreset,
  savedTrips,
  onSelectSavedTrip,
  onNewTrip,
  onDeleteSavedTrip,
  currentTrip,
  onSubmitPrompt,
  isLoading,
}) => {
  const [promptInput, setPromptInput] = useState('');
  const [showSavedDrawer, setShowSavedDrawer] = useState(false);
  const [showThemeDrawer, setShowThemeDrawer] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const currentTheme = THEME_CONFIGS[themePreset] || THEME_CONFIGS.nord;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!promptInput.trim() || isLoading) return;
    onSubmitPrompt(promptInput);
    if (mobileMenuOpen) setMobileMenuOpen(false);
  };

  const handleSelectPreset = (presetText: string) => {
    setPromptInput(presetText);
  };

  const handleAddChip = (appendStr: string) => {
    if (!promptInput.trim()) {
      setPromptInput(`3 Days trip${appendStr}`);
    } else if (!promptInput.includes(appendStr)) {
      setPromptInput((prev) => `${prev.trim()}${appendStr}`);
    }
  };

  return (
    <>
      {/* Mobile Bar Trigger */}
      <div className="lg:hidden sticky top-0 z-40 bg-white/90 dark:bg-slate-900/90 backdrop-blur-md border-b border-slate-200 dark:border-slate-800 px-4 py-3 flex items-center justify-between">
        <div className="flex items-center space-x-2.5" onClick={onNewTrip}>
          <div className={`w-8 h-8 rounded-xl bg-gradient-to-tr ${currentTheme.accentGradient} flex items-center justify-center text-white shadow-sm`}>
            <Compass className="w-5 h-5" />
          </div>
          <span className="font-extrabold text-base text-slate-900 dark:text-white tracking-tight">
            Trip Planner <span className={currentTheme.accentText}>AI</span>
          </span>
        </div>

        <button
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          className="p-2 rounded-xl bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-200"
        >
          {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
        </button>
      </div>

      {/* Sidebar Panel Wrapper */}
      <aside
        className={`fixed inset-y-0 left-0 z-50 w-80 bg-white dark:bg-slate-900 border-r border-slate-200/90 dark:border-slate-800 flex flex-col justify-between transition-transform duration-300 lg:static lg:translate-x-0 ${
          mobileMenuOpen ? 'translate-x-0 shadow-2xl' : '-translate-x-full'
        }`}
      >
        {/* Top Header */}
        <div className="p-5 border-b border-slate-100 dark:border-slate-800/80 space-y-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-3 cursor-pointer" onClick={onNewTrip}>
              <div className={`w-10 h-10 rounded-2xl bg-gradient-to-tr ${currentTheme.accentGradient} flex items-center justify-center text-white shadow-md shadow-blue-500/10`}>
                <Compass className="w-6 h-6 animate-pulse" />
              </div>
              <div>
                <div className="flex items-center space-x-1.5">
                  <span className="font-extrabold text-lg tracking-tight text-slate-900 dark:text-white">
                    Trip Studio
                  </span>
                  <span className={`px-2 py-0.5 rounded-full text-[10px] font-bold ${currentTheme.badgeBg} ${currentTheme.badgeText}`}>
                    Gemini 3.6
                  </span>
                </div>
                <p className="text-[11px] text-slate-500 dark:text-slate-400 font-medium">
                  AI Travel Workspace
                </p>
              </div>
            </div>

            <button
              onClick={() => setMobileMenuOpen(false)}
              className="lg:hidden p-1.5 rounded-lg text-slate-400 hover:text-slate-600"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* New Trip CTA Button */}
          <button
            onClick={() => {
              onNewTrip();
              setPromptInput('');
            }}
            className="w-full inline-flex items-center justify-center space-x-2 py-2.5 px-4 rounded-2xl bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 text-slate-800 dark:text-slate-100 font-bold text-xs transition-colors cursor-pointer"
          >
            <Plus className="w-4 h-4 text-blue-500" />
            <span>Create New Plan</span>
          </button>
        </div>

        {/* Middle Content Studio Form */}
        <div className="flex-1 overflow-y-auto p-5 space-y-5">
          <form onSubmit={handleSubmit} className="space-y-3">
            <div className="flex items-center justify-between">
              <label className="text-xs font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider flex items-center space-x-1">
                <Sparkles className="w-3.5 h-3.5 text-amber-500" />
                <span>Prompt Studio</span>
              </label>
            </div>

            <textarea
              value={promptInput}
              onChange={(e) => setPromptInput(e.target.value)}
              placeholder="Where do you want to travel? e.g. 4 days in Florence focusing on art, pasta & Tuscan wine..."
              rows={4}
              disabled={isLoading}
              className="w-full p-3.5 text-xs sm:text-sm bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-2xl focus:outline-none focus:ring-2 focus:ring-blue-500 resize-none placeholder:text-slate-400 dark:placeholder:text-slate-600 font-sans"
            />

            {/* Quick Chips */}
            <div className="flex flex-wrap gap-1">
              {QUICK_CHIPS.map((chip, idx) => (
                <button
                  key={idx}
                  type="button"
                  onClick={() => handleAddChip(chip.append)}
                  className="text-[10px] px-2 py-1 rounded-lg bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 hover:bg-blue-50 dark:hover:bg-slate-700 transition-colors cursor-pointer"
                >
                  {chip.label}
                </button>
              ))}
            </div>

            <button
              type="submit"
              disabled={isLoading || !promptInput.trim()}
              className={`w-full py-3 px-4 rounded-2xl bg-gradient-to-r ${currentTheme.accentGradient} text-white font-bold text-xs sm:text-sm shadow-lg shadow-blue-500/20 hover:opacity-95 disabled:opacity-50 transition-all flex items-center justify-center space-x-2 cursor-pointer`}
            >
              {isLoading ? (
                <span>Generating Plan...</span>
              ) : (
                <>
                  <span>Build Itinerary</span>
                  <Send className="w-3.5 h-3.5" />
                </>
              )}
            </button>
          </form>

          {/* Quick Idea Presets */}
          <div className="space-y-2 pt-2 border-t border-slate-100 dark:border-slate-800/60">
            <div className="text-[11px] font-bold text-slate-400 uppercase tracking-wider">
              Popular Destination Ideas
            </div>
            <div className="space-y-1.5">
              {PRESET_PROMPTS.map((p, idx) => (
                <button
                  key={idx}
                  onClick={() => handleSelectPreset(p)}
                  className="w-full text-left p-2.5 rounded-xl bg-slate-50 dark:bg-slate-950/60 hover:bg-slate-100 dark:hover:bg-slate-800 text-[11px] text-slate-700 dark:text-slate-300 transition-colors leading-snug cursor-pointer line-clamp-2"
                >
                  {p}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Footer Settings & Drawers */}
        <div className="p-4 border-t border-slate-100 dark:border-slate-800/80 bg-slate-50/50 dark:bg-slate-950/40 space-y-2">
          {/* Saved Trips Drawer Toggle */}
          {savedTrips.length > 0 && (
            <div className="relative">
              <button
                onClick={() => setShowSavedDrawer(!showSavedDrawer)}
                className="w-full flex items-center justify-between p-2.5 rounded-xl bg-white dark:bg-slate-800 border border-slate-200/80 dark:border-slate-700/80 text-xs font-semibold text-slate-700 dark:text-slate-200 hover:bg-slate-50 transition-colors cursor-pointer"
              >
                <div className="flex items-center space-x-2">
                  <BookMarked className="w-4 h-4 text-blue-500" />
                  <span>Saved Plans ({savedTrips.length})</span>
                </div>
                <ChevronRight className={`w-4 h-4 transition-transform ${showSavedDrawer ? 'rotate-90' : ''}`} />
              </button>

              {showSavedDrawer && (
                <div className="mt-2 p-2 bg-white dark:bg-slate-800 rounded-2xl border border-slate-200 dark:border-slate-700 max-h-48 overflow-y-auto space-y-1 shadow-lg">
                  {savedTrips.map((trip, idx) => (
                    <div
                      key={idx}
                      className="flex items-center justify-between p-2 rounded-xl hover:bg-slate-50 dark:hover:bg-slate-700/50 text-xs cursor-pointer group"
                    >
                      <div
                        onClick={() => {
                          onSelectSavedTrip(trip);
                          setShowSavedDrawer(false);
                          if (mobileMenuOpen) setMobileMenuOpen(false);
                        }}
                        className="flex-1 truncate font-medium text-slate-800 dark:text-slate-200"
                      >
                        {trip.tripName}
                      </div>
                      {onDeleteSavedTrip && (
                        <button
                          onClick={(e) => {
                            e.stopPropagation();
                            onDeleteSavedTrip(idx);
                          }}
                          className="opacity-0 group-hover:opacity-100 text-slate-300 hover:text-rose-500 p-1"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      )}
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}

          {/* Style Preset Selector Drawer */}
          <div className="relative">
            <button
              onClick={() => setShowThemeDrawer(!showThemeDrawer)}
              className="w-full flex items-center justify-between p-2.5 rounded-xl bg-white dark:bg-slate-800 border border-slate-200/80 dark:border-slate-700/80 text-xs font-semibold text-slate-700 dark:text-slate-200 hover:bg-slate-50 transition-colors cursor-pointer"
            >
              <div className="flex items-center space-x-2">
                <Palette className="w-4 h-4 text-purple-500" />
                <span>Theme: {currentTheme.name}</span>
              </div>
              <ChevronRight className={`w-4 h-4 transition-transform ${showThemeDrawer ? 'rotate-90' : ''}`} />
            </button>

            {showThemeDrawer && (
              <div className="mt-2 p-2 bg-white dark:bg-slate-800 rounded-2xl border border-slate-200 dark:border-slate-700 space-y-1 shadow-lg">
                {Object.values(THEME_CONFIGS).map((theme) => (
                  <button
                    key={theme.id}
                    onClick={() => {
                      setThemePreset(theme.id);
                      setShowThemeDrawer(false);
                    }}
                    className={`w-full flex items-center justify-between p-2 rounded-xl text-xs transition-colors cursor-pointer ${
                      theme.id === themePreset
                        ? 'bg-blue-50 dark:bg-slate-700 font-bold text-blue-600 dark:text-blue-400'
                        : 'hover:bg-slate-50 dark:hover:bg-slate-700/50 text-slate-700 dark:text-slate-300'
                    }`}
                  >
                    <span className="flex items-center space-x-2">
                      <span>{theme.emoji}</span>
                      <span>{theme.name}</span>
                    </span>
                    {theme.id === themePreset && <Check className="w-3.5 h-3.5" />}
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Dark Mode Switcher */}
          <div className="flex items-center justify-between px-3 py-2 bg-white dark:bg-slate-800 rounded-xl border border-slate-200/80 dark:border-slate-700/80 text-xs text-slate-600 dark:text-slate-300">
            <span className="font-semibold flex items-center space-x-1.5">
              {darkMode ? <Sun className="w-4 h-4 text-amber-400" /> : <Moon className="w-4 h-4 text-slate-600" />}
              <span>{darkMode ? 'Dark Mode' : 'Light Mode'}</span>
            </span>

            <button
              onClick={() => setDarkMode((prev) => !prev)}
              className={`w-9 h-5 rounded-full p-0.5 transition-colors cursor-pointer ${
                darkMode ? 'bg-blue-600' : 'bg-slate-300'
              }`}
            >
              <div
                className={`w-4 h-4 rounded-full bg-white transition-transform ${
                  darkMode ? 'translate-x-4' : 'translate-x-0'
                }`}
              />
            </button>
          </div>
        </div>
      </aside>
    </>
  );
};
