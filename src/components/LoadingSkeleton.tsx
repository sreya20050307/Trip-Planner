import React, { useState, useEffect } from 'react';
import { Compass, Sparkles } from 'lucide-react';

const DYNAMIC_MESSAGES = [
  'Consulting AI travel planner...',
  'Analyzing optimal daily routes...',
  'Curating top-rated local dining & cultural stops...',
  'Formatting timeline with realistic schedules...',
  'Polishing structured day-by-day itinerary...',
];

export const LoadingSkeleton: React.FC = () => {
  const [msgIndex, setMsgIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setMsgIndex((prev) => (prev + 1) % DYNAMIC_MESSAGES.length);
    }, 2800);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="w-full max-w-4xl mx-auto space-y-6 animate-fadeIn">
      {/* Loading Status Card */}
      <div className="bg-white dark:bg-slate-800 rounded-2xl p-6 sm:p-8 border border-slate-200/80 dark:border-slate-700/80 shadow-lg text-center space-y-3">
        <div className="inline-flex p-3 rounded-2xl bg-blue-50 dark:bg-blue-950/80 text-blue-600 dark:text-blue-400 animate-bounce">
          <Compass className="w-8 h-8 animate-spin" />
        </div>

        <h3 className="text-lg font-bold text-slate-900 dark:text-white flex items-center justify-center space-x-2">
          <span>{DYNAMIC_MESSAGES[msgIndex]}</span>
          <Sparkles className="w-4 h-4 text-amber-500 animate-pulse" />
        </h3>

        <p className="text-xs text-slate-500 dark:text-slate-400">
          Enforcing JSON schema validation and constructing your custom timeline (~5-10s)
        </p>

        {/* Progress Bar */}
        <div className="w-full max-w-md mx-auto bg-slate-100 dark:bg-slate-700 h-2 rounded-full overflow-hidden">
          <div className="bg-gradient-to-r from-blue-600 to-indigo-500 h-full w-full animate-pulse rounded-full" />
        </div>
      </div>

      {/* Skeleton Day Cards */}
      {[1, 2].map((i) => (
        <div
          key={i}
          className="bg-white dark:bg-slate-800 rounded-2xl border border-slate-200/80 dark:border-slate-700/80 p-6 space-y-4 shadow-sm animate-pulse"
        >
          {/* Skeleton Header */}
          <div className="flex items-center space-x-3">
            <div className="w-9 h-9 rounded-xl bg-slate-200 dark:bg-slate-700" />
            <div className="space-y-2 flex-1">
              <div className="h-4 bg-slate-200 dark:bg-slate-700 rounded w-1/3" />
              <div className="h-3 bg-slate-100 dark:bg-slate-700/60 rounded w-1/4" />
            </div>
          </div>

          {/* Skeleton Stops */}
          <div className="space-y-3 pt-2">
            {[1, 2, 3].map((j) => (
              <div
                key={j}
                className="p-4 rounded-xl border border-slate-100 dark:border-slate-700/60 bg-slate-50/50 dark:bg-slate-900/50 space-y-2"
              >
                <div className="flex items-center space-x-2">
                  <div className="h-5 w-16 bg-slate-200 dark:bg-slate-700 rounded" />
                  <div className="h-5 w-24 bg-slate-200 dark:bg-slate-700 rounded" />
                </div>
                <div className="h-4 bg-slate-200 dark:bg-slate-700 rounded w-1/2" />
                <div className="h-3 bg-slate-100 dark:bg-slate-700/60 rounded w-full" />
              </div>
            ))}
          </div>
        </div>
      ))}
    </div>
  );
};
