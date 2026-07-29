import React, { useState } from 'react';
import { TripData, ActiveViewMode, StopType } from '../types';
import { ItineraryView } from './ItineraryView';
import { BudgetOverview } from './BudgetOverview';
import { DestinationHighlights } from './DestinationHighlights';
import { PackingChecklist } from './PackingChecklist';
import {
  Calendar,
  DollarSign,
  Compass,
  Briefcase,
  Layers,
  MapPin,
  Sparkles,
  Printer,
  Download,
  Share2,
  Check,
  Sliders,
} from 'lucide-react';

interface TripWorkspaceProps {
  trip: TripData;
  onUpdateTrip: (updatedTrip: TripData) => void;
  onRefineTrip: (prompt: string) => Promise<void>;
  isRefining: boolean;
}

export const TripWorkspace: React.FC<TripWorkspaceProps> = ({
  trip,
  onUpdateTrip,
  onRefineTrip,
  isRefining,
}) => {
  const [activeView, setActiveView] = useState<ActiveViewMode>('itinerary');
  const [showRefineBar, setShowRefineBar] = useState(false);
  const [refineInput, setRefineInput] = useState('');
  const [copied, setCopied] = useState(false);

  const handleRefineSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!refineInput.trim() || isRefining) return;
    await onRefineTrip(refineInput);
    setRefineInput('');
  };

  const handlePrint = () => {
    window.print();
  };

  const handleExportJSON = () => {
    const dataStr = 'data:text/json;charset=utf-8,' + encodeURIComponent(JSON.stringify(trip, null, 2));
    const downloadAnchor = document.createElement('a');
    downloadAnchor.setAttribute('href', dataStr);
    downloadAnchor.setAttribute('download', `${trip.tripName.replace(/\s+/g, '_')}_itinerary.json`);
    document.body.appendChild(downloadAnchor);
    downloadAnchor.click();
    downloadAnchor.remove();
  };

  const handleShareCopy = () => {
    let totalStops = 0;
    trip.days.forEach((d) => (totalStops += d.stops.length));
    const summaryText = `${trip.tripName}\nDestination: ${trip.destination || 'Custom'}\nDuration: ${
      trip.days.length
    } days (${totalStops} stops)\nGenerated with Trip Planner AI`;
    navigator.clipboard.writeText(summaryText);
    setCopied(true);
    setTimeout(() => setCopied(false), 2500);
  };

  return (
    <div className="w-full max-w-5xl mx-auto space-y-6">
      {/* Workspace Navigation Bar */}
      <div className="bg-white dark:bg-slate-800 rounded-3xl p-3 sm:p-4 border border-slate-200/90 dark:border-slate-700/80 shadow-lg shadow-slate-100/80 dark:shadow-none flex flex-col md:flex-row items-center justify-between gap-3">
        {/* Workspace View Mode Selector Tabs */}
        <div className="flex flex-wrap items-center gap-1.5 w-full md:w-auto">
          <button
            onClick={() => setActiveView('itinerary')}
            className={`flex-1 sm:flex-initial inline-flex items-center justify-center space-x-2 px-4 py-2.5 rounded-2xl text-xs sm:text-sm font-bold transition-all cursor-pointer ${
              activeView === 'itinerary'
                ? 'bg-blue-600 text-white shadow-md shadow-blue-500/20'
                : 'bg-slate-50 dark:bg-slate-900/60 text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-700/60'
            }`}
          >
            <Calendar className="w-4 h-4" />
            <span>Timeline</span>
          </button>

          <button
            onClick={() => setActiveView('budget')}
            className={`flex-1 sm:flex-initial inline-flex items-center justify-center space-x-2 px-4 py-2.5 rounded-2xl text-xs sm:text-sm font-bold transition-all cursor-pointer ${
              activeView === 'budget'
                ? 'bg-emerald-600 text-white shadow-md shadow-emerald-500/20'
                : 'bg-slate-50 dark:bg-slate-900/60 text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-700/60'
            }`}
          >
            <DollarSign className="w-4 h-4" />
            <span>Budget</span>
          </button>

          <button
            onClick={() => setActiveView('highlights')}
            className={`flex-1 sm:flex-initial inline-flex items-center justify-center space-x-2 px-4 py-2.5 rounded-2xl text-xs sm:text-sm font-bold transition-all cursor-pointer ${
              activeView === 'highlights'
                ? 'bg-cyan-600 text-white shadow-md shadow-cyan-500/20'
                : 'bg-slate-50 dark:bg-slate-900/60 text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-700/60'
            }`}
          >
            <Compass className="w-4 h-4" />
            <span>Spots</span>
          </button>

          <button
            onClick={() => setActiveView('packing')}
            className={`flex-1 sm:flex-initial inline-flex items-center justify-center space-x-2 px-4 py-2.5 rounded-2xl text-xs sm:text-sm font-bold transition-all cursor-pointer ${
              activeView === 'packing'
                ? 'bg-purple-600 text-white shadow-md shadow-purple-500/20'
                : 'bg-slate-50 dark:bg-slate-900/60 text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-700/60'
            }`}
          >
            <Briefcase className="w-4 h-4" />
            <span>Packing</span>
          </button>
        </div>

        {/* Global Toolbar Actions */}
        <div className="flex items-center justify-end space-x-2 w-full md:w-auto pt-2 md:pt-0 border-t md:border-t-0 border-slate-100 dark:border-slate-700/60">
          <button
            onClick={() => setShowRefineBar(!showRefineBar)}
            className="inline-flex items-center space-x-1.5 px-3 py-2 rounded-xl text-xs font-semibold bg-slate-100 dark:bg-slate-700 text-slate-700 dark:text-slate-200 hover:bg-slate-200 dark:hover:bg-slate-600 transition-colors cursor-pointer"
          >
            <Sliders className="w-3.5 h-3.5 text-blue-500" />
            <span>AI Refine</span>
          </button>

          <button
            onClick={handlePrint}
            title="Print / Export PDF"
            className="p-2 rounded-xl bg-slate-100 dark:bg-slate-700 hover:bg-slate-200 dark:hover:bg-slate-600 text-slate-700 dark:text-slate-200 transition-colors cursor-pointer"
          >
            <Printer className="w-4 h-4" />
          </button>

          <button
            onClick={handleExportJSON}
            title="Export JSON File"
            className="p-2 rounded-xl bg-slate-100 dark:bg-slate-700 hover:bg-slate-200 dark:hover:bg-slate-600 text-slate-700 dark:text-slate-200 transition-colors cursor-pointer"
          >
            <Download className="w-4 h-4" />
          </button>

          <button
            onClick={handleShareCopy}
            title="Copy Trip Summary"
            className="p-2 rounded-xl bg-slate-100 dark:bg-slate-700 hover:bg-slate-200 dark:hover:bg-slate-600 text-slate-700 dark:text-slate-200 transition-colors cursor-pointer"
          >
            {copied ? <Check className="w-4 h-4 text-emerald-600" /> : <Share2 className="w-4 h-4" />}
          </button>
        </div>
      </div>

      {/* AI Refine Bar drawer */}
      {showRefineBar && (
        <form
          onSubmit={handleRefineSubmit}
          className="bg-gradient-to-r from-blue-50 to-indigo-50 dark:from-slate-800 dark:to-slate-800/90 rounded-3xl p-5 border border-blue-200/80 dark:border-blue-900/60 shadow-md space-y-3"
        >
          <div className="flex items-center space-x-2 text-xs font-bold text-blue-700 dark:text-blue-300">
            <Sparkles className="w-4 h-4 text-blue-600 dark:text-blue-400" />
            <span>Quick AI Refine Assistant</span>
          </div>

          <div className="flex flex-col sm:flex-row gap-2">
            <input
              type="text"
              value={refineInput}
              onChange={(e) => setRefineInput(e.target.value)}
              placeholder='e.g., "Add more seafood stops on Day 1" or "Swap Day 2 museum for a park"'
              disabled={isRefining}
              className="flex-1 px-4 py-2.5 text-xs sm:text-sm bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-2xl focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
            <button
              type="submit"
              disabled={isRefining || !refineInput.trim()}
              className="px-5 py-2.5 rounded-2xl bg-blue-600 hover:bg-blue-700 text-white font-bold text-xs sm:text-sm disabled:opacity-50 transition-all cursor-pointer shadow-md shadow-blue-500/20"
            >
              {isRefining ? 'Updating...' : 'Apply Change'}
            </button>
          </div>
        </form>
      )}

      {/* Active Workspace View Rendering */}
      {activeView === 'itinerary' && (
        <ItineraryView trip={trip} onUpdateTrip={onUpdateTrip} onRefineTrip={onRefineTrip} isRefining={isRefining} />
      )}

      {activeView === 'budget' && <BudgetOverview trip={trip} />}

      {activeView === 'highlights' && <DestinationHighlights trip={trip} />}

      {activeView === 'packing' && <PackingChecklist trip={trip} />}
    </div>
  );
};
