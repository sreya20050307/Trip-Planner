import React, { useState } from 'react';
import { Sparkles, Send, Compass, Sliders, ArrowRight, Zap } from 'lucide-react';
import { TripData } from '../types';

interface InputFormProps {
  onSubmit: (prompt: string) => void;
  isLoading: boolean;
  currentTrip?: TripData | null;
  onRefine?: (refinementPrompt: string) => void;
}

const PRESET_PROMPTS = [
  '3 Days in Tokyo exploring tsukiji ramen, Akihabara tech, and Senso-ji temple',
  '4 Days in Rome with Vatican museum, Colosseum, pasta workshop, and gelaterias',
  'Weekend road trip to Carmel & Big Sur with scenic coastal stops and hiking',
  '5 Days in Paris for art lovers: Louvre, Orsay, Montmartre, and bistro dining',
];

const STYLE_CHIPS = [
  { label: '🍣 Foodie Tour', append: ' focused on famous local food, street eats, and hidden culinary gems' },
  { label: '🏛️ Art & Museums', append: ' with museum visits, historic architecture, and local culture' },
  { label: '🌲 Outdoor & Nature', append: ' incorporating scenic parks, coastal walks, and outdoor views' },
  { label: '⚡ Fast-Paced Highlights', append: ' packed with top rated landmarks and photo spots' },
];

export const InputForm: React.FC<InputFormProps> = ({
  onSubmit,
  isLoading,
  currentTrip,
  onRefine,
}) => {
  const [prompt, setPrompt] = useState('');
  const [refinementText, setRefinementText] = useState('');
  const [isRefineMode, setIsRefineMode] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (isRefineMode && currentTrip && onRefine) {
      if (!refinementText.trim()) return;
      onRefine(refinementText);
      setRefinementText('');
    } else {
      if (!prompt.trim()) return;
      onSubmit(prompt);
    }
  };

  const handleSelectPreset = (preset: string) => {
    setPrompt(preset);
  };

  const handleAddStyleChip = (appendStr: string) => {
    if (!prompt.trim()) {
      setPrompt(`3 Days trip${appendStr}`);
    } else if (!prompt.includes(appendStr)) {
      setPrompt((prev) => `${prev.trim()}${appendStr}`);
    }
  };

  return (
    <div className="w-full max-w-3xl mx-auto bg-white dark:bg-slate-800/90 rounded-3xl shadow-xl shadow-slate-200/50 dark:shadow-none border border-slate-200/80 dark:border-slate-700/80 p-6 sm:p-8 transition-all">
      {/* Header section inside card */}
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center space-x-2.5">
          <div className="p-2.5 rounded-2xl bg-blue-50 dark:bg-blue-950/80 text-blue-600 dark:text-blue-400 border border-blue-100 dark:border-blue-900/60">
            {currentTrip ? <Sliders className="w-5 h-5" /> : <Compass className="w-5 h-5" />}
          </div>
          <div>
            <h2 className="text-xl font-bold text-slate-900 dark:text-white">
              {currentTrip && isRefineMode ? 'Refine Your Itinerary' : 'Plan Your Trip'}
            </h2>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              {currentTrip && isRefineMode
                ? 'Send instructions to tweak or add activities to your plan'
                : 'Enter your destination, duration, and preferences'}
            </p>
          </div>
        </div>

        {currentTrip && onRefine && (
          <button
            type="button"
            onClick={() => setIsRefineMode(!isRefineMode)}
            className="text-xs font-semibold px-3 py-1.5 rounded-xl bg-slate-100 dark:bg-slate-700 text-slate-700 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-600 transition-colors"
          >
            {isRefineMode ? 'Switch to New Trip' : 'Tweak Current Trip'}
          </button>
        )}
      </div>

      <form onSubmit={handleSubmit} className="space-y-4">
        {isRefineMode && currentTrip ? (
          <div>
            <label className="block text-xs font-semibold text-slate-500 dark:text-slate-400 mb-1.5 uppercase tracking-wide">
              Refinement Instruction
            </label>
            <textarea
              value={refinementText}
              onChange={(e) => setRefinementText(e.target.value)}
              placeholder='e.g., "Make Day 2 more relaxing with afternoon tea", "Add an evening jazz bar to Day 1", or "Swap Day 3 lunch for seafood"'
              rows={3}
              disabled={isLoading}
              className="w-full px-4 py-3 text-slate-800 dark:text-slate-100 bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-2xl focus:outline-none focus:ring-2 focus:ring-blue-500/50 focus:border-blue-500 transition-all text-sm sm:text-base placeholder:text-slate-400 dark:placeholder:text-slate-500 resize-none"
            />
          </div>
        ) : (
          <div>
            <label className="block text-xs font-semibold text-slate-500 dark:text-slate-400 mb-1.5 uppercase tracking-wide">
              Trip Details & Preferences
            </label>
            <textarea
              value={prompt}
              onChange={(e) => setPrompt(e.target.value)}
              placeholder="Describe your dream trip—cities, interests, duration, travel style (e.g., 3 days in Barcelona focused on architecture, tapas, and beach walks)..."
              rows={4}
              disabled={isLoading}
              className="w-full px-4 py-3.5 text-slate-800 dark:text-slate-100 bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-2xl focus:outline-none focus:ring-2 focus:ring-blue-500/50 focus:border-blue-500 transition-all text-sm sm:text-base placeholder:text-slate-400 dark:placeholder:text-slate-500 resize-none shadow-inner"
            />

            {/* Quick Style Addons */}
            {!currentTrip && (
              <div className="flex flex-wrap items-center gap-1.5 pt-2">
                <span className="text-xs text-slate-400 dark:text-slate-500 font-medium mr-1 flex items-center">
                  <Zap className="w-3.5 h-3.5 mr-0.5 text-amber-500" /> Add focus:
                </span>
                {STYLE_CHIPS.map((chip, idx) => (
                  <button
                    key={idx}
                    type="button"
                    onClick={() => handleAddStyleChip(chip.append)}
                    className="text-xs px-2.5 py-1 rounded-lg bg-slate-100 dark:bg-slate-700/60 hover:bg-blue-50 dark:hover:bg-blue-950 text-slate-600 dark:text-slate-300 hover:text-blue-600 dark:hover:text-blue-400 transition-colors cursor-pointer"
                  >
                    {chip.label}
                  </button>
                ))}
              </div>
            )}
          </div>
        )}

        {/* Action Button & Presets */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pt-2">
          {!isRefineMode && (
            <div className="flex items-center space-x-1.5 text-xs text-slate-500 dark:text-slate-400">
              <Sparkles className="w-4 h-4 text-amber-500 flex-shrink-0" />
              <span>AI returns a structured interactive schedule</span>
            </div>
          )}

          <button
            type="submit"
            disabled={isLoading || (isRefineMode ? !refinementText.trim() : !prompt.trim())}
            className="w-full sm:w-auto inline-flex items-center justify-center space-x-2 px-7 py-3.5 rounded-2xl bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 text-white font-bold text-sm sm:text-base shadow-lg shadow-blue-500/25 disabled:opacity-50 disabled:cursor-not-allowed transition-all cursor-pointer transform hover:-translate-y-0.5 active:translate-y-0"
          >
            {isLoading ? (
              <>
                <svg className="animate-spin h-5 w-5 text-white" fill="none" viewBox="0 0 24 24">
                  <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                  <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
                </svg>
                <span>Generating Itinerary...</span>
              </>
            ) : (
              <>
                <span>{isRefineMode ? 'Apply Refinements' : 'Generate Itinerary'}</span>
                {isRefineMode ? <ArrowRight className="w-5 h-5" /> : <Send className="w-4 h-4" />}
              </>
            )}
          </button>
        </div>
      </form>

      {/* Preset Suggestions */}
      {!isRefineMode && !currentTrip && (
        <div className="mt-6 pt-5 border-t border-slate-100 dark:border-slate-700/60">
          <p className="text-xs font-semibold text-slate-400 dark:text-slate-500 uppercase tracking-wider mb-2.5">
            Or try one of these ideas:
          </p>
          <div className="flex flex-wrap gap-2">
            {PRESET_PROMPTS.map((preset, index) => (
              <button
                key={index}
                type="button"
                onClick={() => handleSelectPreset(preset)}
                className="text-xs text-left px-3 py-2 rounded-xl bg-slate-100 dark:bg-slate-700/60 hover:bg-blue-50 dark:hover:bg-blue-950/60 text-slate-700 dark:text-slate-300 hover:text-blue-600 dark:hover:text-blue-400 border border-slate-200/60 dark:border-slate-600/50 transition-all cursor-pointer"
              >
                {preset}
              </button>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

