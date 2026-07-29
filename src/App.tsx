import React, { useEffect } from 'react';
import { useLocalStorage } from './hooks/useLocalStorage';
import { useTripGenerator } from './hooks/useTripGenerator';
import { TripData, ThemePreset } from './types';
import { THEME_CONFIGS } from './lib/themeConfig';
import { Sidebar } from './components/Sidebar';
import { TripWorkspace } from './components/TripWorkspace';
import { LoadingSkeleton } from './components/LoadingSkeleton';
import { ErrorDisplay } from './components/ErrorDisplay';
import { EmptyState } from './components/EmptyState';

export default function App() {
  const [darkMode, setDarkMode] = useLocalStorage<boolean>('trip_planner_dark_mode', false);
  const [themePreset, setThemePreset] = useLocalStorage<ThemePreset>('trip_planner_theme_preset', 'nord');
  const [savedTrips, setSavedTrips] = useLocalStorage<TripData[]>('trip_planner_saved_trips', []);

  const currentTheme = THEME_CONFIGS[themePreset] || THEME_CONFIGS.nord;

  const {
    isLoading,
    error,
    isTimeout,
    tripData,
    generateTrip,
    retryLastPrompt,
    setTripData,
    resetError,
  } = useTripGenerator();

  // Apply dark mode class to HTML root
  useEffect(() => {
    if (darkMode) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [darkMode]);

  const handleSaveTrip = (tripToSave: TripData) => {
    setSavedTrips((prev) => {
      const existsIndex = prev.findIndex((t) => t.tripName === tripToSave.tripName);
      if (existsIndex >= 0) {
        const updated = [...prev];
        updated[existsIndex] = tripToSave;
        return updated;
      }
      return [tripToSave, ...prev];
    });
  };

  const handleDeleteSavedTrip = (index: number) => {
    setSavedTrips((prev) => prev.filter((_, i) => i !== index));
  };

  const handleSelectSavedTrip = (saved: TripData) => {
    resetError();
    setTripData(saved);
  };

  const handleNewTrip = () => {
    resetError();
    setTripData(null);
  };

  const handleRefineTrip = (refinementPrompt: string) => {
    if (!tripData) return;
    generateTrip(refinementPrompt, tripData);
  };

  return (
    <div className={`min-h-screen ${currentTheme.bgClass} text-slate-800 dark:text-slate-100 flex flex-col lg:flex-row font-sans transition-colors selection:bg-blue-500 selection:text-white min-w-full`}>
      {/* Studio Sidebar Rail */}
      <Sidebar
        darkMode={darkMode}
        setDarkMode={setDarkMode}
        themePreset={themePreset}
        setThemePreset={setThemePreset}
        savedTrips={savedTrips}
        onSelectSavedTrip={handleSelectSavedTrip}
        onNewTrip={handleNewTrip}
        onDeleteSavedTrip={handleDeleteSavedTrip}
        currentTrip={tripData}
        onSubmitPrompt={(p) => generateTrip(p, null)}
        isLoading={isLoading}
      />

      {/* Main Studio Canvas */}
      <div className="flex-1 flex flex-col min-w-0">
        <main className="flex-1 p-4 sm:p-6 lg:p-8 max-w-6xl w-full mx-auto space-y-6">
          {error ? (
            <ErrorDisplay
              error={error}
              isTimeout={isTimeout}
              onRetry={retryLastPrompt}
              onReset={resetError}
            />
          ) : isLoading ? (
            <LoadingSkeleton />
          ) : tripData ? (
            <TripWorkspace
              trip={tripData}
              onUpdateTrip={(updated) => {
                setTripData(updated);
                handleSaveTrip(updated);
              }}
              onRefineTrip={async (p) => handleRefineTrip(p)}
              isRefining={isLoading}
            />
          ) : (
            <EmptyState />
          )}
        </main>

        {/* Footer Bar */}
        <footer className="border-t border-slate-200/80 dark:border-slate-800/80 py-4 px-6 text-center text-xs text-slate-500 dark:text-slate-400">
          <div className="max-w-6xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-2">
            <div>Trip Planner AI Studio — Gemini 3.6 Engine</div>
            <div className="flex items-center space-x-3 text-[11px]">
              <span>Style: {currentTheme.name}</span>
              <span>•</span>
              <span>Server Proxy Shield Active</span>
              <span>•</span>
              <span>Structured Travel Engine</span>
            </div>
          </div>
        </footer>
      </div>
    </div>
  );
}


