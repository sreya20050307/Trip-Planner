import React from 'react';
import { Compass, Sparkles, MapPin, Calendar, DollarSign, Briefcase, Layers } from 'lucide-react';

export const EmptyState: React.FC = () => {
  return (
    <div className="w-full max-w-3xl mx-auto py-10 px-6 text-center space-y-8">
      <div className="relative inline-block">
        <div className="w-20 h-20 sm:w-24 sm:h-24 mx-auto rounded-3xl bg-gradient-to-tr from-blue-600 via-indigo-600 to-purple-600 flex items-center justify-center text-white shadow-2xl shadow-blue-500/25">
          <Compass className="w-10 h-10 sm:w-12 sm:h-12 animate-pulse" />
        </div>
        <div className="absolute -top-1 -right-1 p-2 rounded-2xl bg-amber-400 text-slate-900 shadow-lg">
          <Sparkles className="w-4 h-4" />
        </div>
      </div>

      <div className="space-y-2">
        <h3 className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white tracking-tight">
          Welcome to Your AI Travel Workspace
        </h3>
        <p className="text-sm text-slate-600 dark:text-slate-400 max-w-lg mx-auto leading-relaxed font-medium">
          Type your desired destination, duration, or travel style above. Gemini 3.6 will generate a multi-dimensional itinerary workspace.
        </p>
      </div>

      {/* Feature Cards Grid */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 text-left">
        <div className="p-4 rounded-2xl bg-white dark:bg-slate-800/90 border border-slate-200/80 dark:border-slate-700/80 shadow-sm space-y-1.5">
          <div className="p-2 w-fit rounded-xl bg-blue-50 dark:bg-blue-950/80 text-blue-600 dark:text-blue-400">
            <Calendar className="w-4 h-4" />
          </div>
          <div className="font-bold text-xs text-slate-900 dark:text-white">Timeline View</div>
          <p className="text-[11px] text-slate-500 dark:text-slate-400 leading-snug">
            Interactive day schedule with drag reordering and instant edits.
          </p>
        </div>

        <div className="p-4 rounded-2xl bg-white dark:bg-slate-800/90 border border-slate-200/80 dark:border-slate-700/80 shadow-sm space-y-1.5">
          <div className="p-2 w-fit rounded-xl bg-emerald-50 dark:bg-emerald-950/80 text-emerald-600 dark:text-emerald-400">
            <DollarSign className="w-4 h-4" />
          </div>
          <div className="font-bold text-xs text-slate-900 dark:text-white">Budget Analytics</div>
          <p className="text-[11px] text-slate-500 dark:text-slate-400 leading-snug">
            Estimated dining & activity costs broken down by category.
          </p>
        </div>

        <div className="p-4 rounded-2xl bg-white dark:bg-slate-800/90 border border-slate-200/80 dark:border-slate-700/80 shadow-sm space-y-1.5">
          <div className="p-2 w-fit rounded-xl bg-cyan-50 dark:bg-cyan-950/80 text-cyan-600 dark:text-cyan-400">
            <MapPin className="w-4 h-4" />
          </div>
          <div className="font-bold text-xs text-slate-900 dark:text-white">Spots Catalogue</div>
          <p className="text-[11px] text-slate-500 dark:text-slate-400 leading-snug">
            Filterable grid with Google Maps search integration.
          </p>
        </div>

        <div className="p-4 rounded-2xl bg-white dark:bg-slate-800/90 border border-slate-200/80 dark:border-slate-700/80 shadow-sm space-y-1.5">
          <div className="p-2 w-fit rounded-xl bg-purple-50 dark:bg-purple-950/80 text-purple-600 dark:text-purple-400">
            <Briefcase className="w-4 h-4" />
          </div>
          <div className="font-bold text-xs text-slate-900 dark:text-white">Packing Assistant</div>
          <p className="text-[11px] text-slate-500 dark:text-slate-400 leading-snug">
            Smart packing checklist tailored to your trip duration.
          </p>
        </div>
      </div>
    </div>
  );
};

