import React, { useState, useMemo } from 'react';
import {
  Sparkles,
  MapPin,
  Calendar,
  Save,
  Download,
  Plus,
  Sliders,
  Check,
  Share2,
  Utensils,
  Landmark,
  Compass,
  Bus,
  Layers,
  Printer,
  Filter,
} from 'lucide-react';
import { TripData, TripDay, StopType } from '../types';
import { DayCard } from './DayCard';

interface ItineraryViewProps {
  trip: TripData;
  onUpdateTrip: (updatedTrip: TripData) => void;
  onSaveTrip?: (trip: TripData) => void;
  onRefineTrip: (refinementPrompt: string) => void;
  isRefining: boolean;
}

export const ItineraryView: React.FC<ItineraryViewProps> = ({
  trip,
  onUpdateTrip,
  onSaveTrip,
  onRefineTrip,
  isRefining,
}) => {
  const [refineInput, setRefineInput] = useState('');
  const [isSaved, setIsSaved] = useState(false);
  const [copied, setCopied] = useState(false);
  const [showRefineDrawer, setShowRefineDrawer] = useState(false);
  const [activeCategoryFilter, setActiveCategoryFilter] = useState<StopType | 'all'>('all');

  // Compute Itinerary Statistics
  const stats = useMemo(() => {
    let totalStops = 0;
    const categoryCounts: Record<StopType, number> = {
      food: 0,
      museum: 0,
      outdoor: 0,
      transport: 0,
      other: 0,
    };

    trip.days.forEach((day) => {
      day.stops.forEach((stop) => {
        totalStops++;
        const typeKey = stop.type in categoryCounts ? stop.type : 'other';
        categoryCounts[typeKey] = (categoryCounts[typeKey] || 0) + 1;
      });
    });

    const avgStopsPerDay = trip.days.length > 0 ? (totalStops / trip.days.length).toFixed(1) : '0';

    return {
      totalStops,
      avgStopsPerDay,
      categoryCounts,
    };
  }, [trip]);

  const handleRemoveDay = (dayIndex: number) => {
    const updatedDays = trip.days
      .filter((_, idx) => idx !== dayIndex)
      .map((d, newIdx) => ({
        ...d,
        day: newIdx + 1,
      }));

    onUpdateTrip({
      ...trip,
      days: updatedDays,
    });
  };

  const handleUpdateDay = (dayIndex: number, updatedDay: TripDay) => {
    const newDays = [...trip.days];
    newDays[dayIndex] = updatedDay;
    onUpdateTrip({
      ...trip,
      days: newDays,
    });
  };

  const handleAddDay = () => {
    const newDayNum = trip.days.length + 1;
    const newDay: TripDay = {
      day: newDayNum,
      title: `Day ${newDayNum} - Extra Exploration`,
      stops: [
        {
          id: `stop-${newDayNum}-1-${Date.now()}`,
          time: '09:30 AM',
          location: 'Local Landmark / Park',
          description: 'Custom activity added to itinerary.',
          type: 'outdoor',
        },
      ],
    };

    onUpdateTrip({
      ...trip,
      days: [...trip.days, newDay],
    });
  };

  const handleSave = () => {
    if (onSaveTrip) {
      onSaveTrip(trip);
      setIsSaved(true);
      setTimeout(() => setIsSaved(false), 3000);
    }
  };

  const handleExportJSON = () => {
    const dataStr = 'data:text/json;charset=utf-8,' + encodeURIComponent(JSON.stringify(trip, null, 2));
    const downloadAnchor = document.createElement('a');
    downloadAnchor.setAttribute('href', dataStr);
    downloadAnchor.setAttribute('download', `${trip.tripName.toLowerCase().replace(/\s+/g, '_')}_itinerary.json`);
    document.body.appendChild(downloadAnchor);
    downloadAnchor.click();
    downloadAnchor.remove();
  };

  const handlePrint = () => {
    window.print();
  };

  const handleShareCopy = () => {
    const summaryText = `${trip.tripName}\nDestination: ${trip.destination || 'Custom'}\nDuration: ${
      trip.days.length
    } days (${stats.totalStops} activities)\nGenerated with Trip Planner AI`;
    navigator.clipboard.writeText(summaryText);
    setCopied(true);
    setTimeout(() => setCopied(false), 2500);
  };

  const handleRefineSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!refineInput.trim() || isRefining) return;
    onRefineTrip(refineInput.trim());
    setRefineInput('');
  };

  // Filter trip days/stops based on active category filter
  const filteredTrip = useMemo(() => {
    if (activeCategoryFilter === 'all') return trip;

    const filteredDays = trip.days.map((day) => ({
      ...day,
      stops: day.stops.filter((stop) => stop.type === activeCategoryFilter),
    }));

    return {
      ...trip,
      days: filteredDays,
    };
  }, [trip, activeCategoryFilter]);

  return (
    <div className="w-full max-w-4xl mx-auto space-y-6">
      {/* Top Banner Card */}
      <div className="bg-white dark:bg-slate-800 rounded-3xl p-6 sm:p-8 border border-slate-200/90 dark:border-slate-700/80 shadow-xl shadow-slate-100/80 dark:shadow-none space-y-6">
        <div className="flex flex-col md:flex-row md:items-start justify-between gap-4">
          <div className="space-y-2 flex-1">
            <div className="flex flex-wrap items-center gap-2">
              {trip.destination && (
                <span className="inline-flex items-center text-xs font-semibold px-3 py-1 rounded-full bg-blue-50 dark:bg-blue-950/80 text-blue-600 dark:text-blue-400 border border-blue-200 dark:border-blue-800">
                  <MapPin className="w-3.5 h-3.5 mr-1" />
                  {trip.destination}
                </span>
              )}
              <span className="inline-flex items-center text-xs font-semibold px-3 py-1 rounded-full bg-slate-100 dark:bg-slate-700 text-slate-700 dark:text-slate-300">
                <Calendar className="w-3.5 h-3.5 mr-1" />
                {trip.days.length} {trip.days.length === 1 ? 'Day' : 'Days'}
              </span>
              <span className="inline-flex items-center text-xs font-semibold px-3 py-1 rounded-full bg-indigo-50 dark:bg-indigo-950/80 text-indigo-600 dark:text-indigo-400 border border-indigo-200 dark:border-indigo-800">
                <Layers className="w-3.5 h-3.5 mr-1" />
                {stats.totalStops} Stops
              </span>
            </div>

            <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white tracking-tight">
              {trip.tripName}
            </h1>

            {trip.summary && (
              <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                {trip.summary}
              </p>
            )}
          </div>

          {/* Action Toolbar */}
          <div className="flex flex-wrap items-center gap-2">
            <button
              onClick={handleSave}
              className={`inline-flex items-center space-x-1.5 px-4 py-2.5 rounded-xl text-xs sm:text-sm font-semibold transition-all cursor-pointer ${
                isSaved
                  ? 'bg-emerald-600 text-white'
                  : 'bg-blue-600 hover:bg-blue-700 text-white shadow-md shadow-blue-500/20'
              }`}
            >
              {isSaved ? <Check className="w-4 h-4" /> : <Save className="w-4 h-4" />}
              <span>{isSaved ? 'Saved!' : 'Save Trip'}</span>
            </button>

            <button
              onClick={() => setShowRefineDrawer(!showRefineDrawer)}
              className="inline-flex items-center space-x-1.5 px-3.5 py-2.5 rounded-xl text-xs sm:text-sm font-semibold bg-slate-100 dark:bg-slate-700 hover:bg-slate-200 dark:hover:bg-slate-600 text-slate-700 dark:text-slate-200 transition-all cursor-pointer"
            >
              <Sliders className="w-4 h-4 text-blue-600 dark:text-blue-400" />
              <span>Refine</span>
            </button>

            <button
              onClick={handlePrint}
              title="Print or Save PDF"
              className="p-2.5 rounded-xl bg-slate-100 dark:bg-slate-700 hover:bg-slate-200 dark:hover:bg-slate-600 text-slate-700 dark:text-slate-200 transition-all cursor-pointer"
            >
              <Printer className="w-4 h-4" />
            </button>

            <button
              onClick={handleExportJSON}
              title="Export JSON"
              className="p-2.5 rounded-xl bg-slate-100 dark:bg-slate-700 hover:bg-slate-200 dark:hover:bg-slate-600 text-slate-700 dark:text-slate-200 transition-all cursor-pointer"
            >
              <Download className="w-4 h-4" />
            </button>

            <button
              onClick={handleShareCopy}
              title="Copy Summary"
              className="p-2.5 rounded-xl bg-slate-100 dark:bg-slate-700 hover:bg-slate-200 dark:hover:bg-slate-600 text-slate-700 dark:text-slate-200 transition-all cursor-pointer relative"
            >
              {copied ? <Check className="w-4 h-4 text-emerald-600" /> : <Share2 className="w-4 h-4" />}
            </button>
          </div>
        </div>

        {/* Quick Statistics Breakdown Bar */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-4 border-t border-slate-100 dark:border-slate-700/80">
          <div className="p-3 rounded-2xl bg-slate-50 dark:bg-slate-900/60 border border-slate-100 dark:border-slate-700/50 flex items-center space-x-3">
            <div className="p-2 rounded-xl bg-amber-500/10 text-amber-600 dark:text-amber-400">
              <Utensils className="w-4 h-4" />
            </div>
            <div>
              <div className="text-xs text-slate-400 dark:text-slate-500 font-medium">Dining</div>
              <div className="text-sm font-bold text-slate-800 dark:text-slate-100">
                {stats.categoryCounts.food} stops
              </div>
            </div>
          </div>

          <div className="p-3 rounded-2xl bg-slate-50 dark:bg-slate-900/60 border border-slate-100 dark:border-slate-700/50 flex items-center space-x-3">
            <div className="p-2 rounded-xl bg-purple-500/10 text-purple-600 dark:text-purple-400">
              <Landmark className="w-4 h-4" />
            </div>
            <div>
              <div className="text-xs text-slate-400 dark:text-slate-500 font-medium">Culture</div>
              <div className="text-sm font-bold text-slate-800 dark:text-slate-100">
                {stats.categoryCounts.museum} stops
              </div>
            </div>
          </div>

          <div className="p-3 rounded-2xl bg-slate-50 dark:bg-slate-900/60 border border-slate-100 dark:border-slate-700/50 flex items-center space-x-3">
            <div className="p-2 rounded-xl bg-emerald-500/10 text-emerald-600 dark:text-emerald-400">
              <Compass className="w-4 h-4" />
            </div>
            <div>
              <div className="text-xs text-slate-400 dark:text-slate-500 font-medium">Outdoors</div>
              <div className="text-sm font-bold text-slate-800 dark:text-slate-100">
                {stats.categoryCounts.outdoor} stops
              </div>
            </div>
          </div>

          <div className="p-3 rounded-2xl bg-slate-50 dark:bg-slate-900/60 border border-slate-100 dark:border-slate-700/50 flex items-center space-x-3">
            <div className="p-2 rounded-xl bg-blue-500/10 text-blue-600 dark:text-blue-400">
              <Bus className="w-4 h-4" />
            </div>
            <div>
              <div className="text-xs text-slate-400 dark:text-slate-500 font-medium">Transit/Other</div>
              <div className="text-sm font-bold text-slate-800 dark:text-slate-100">
                {stats.categoryCounts.transport + stats.categoryCounts.other} stops
              </div>
            </div>
          </div>
        </div>

        {/* Inline AI Refinement Bar */}
        {showRefineDrawer && (
          <form
            onSubmit={handleRefineSubmit}
            className="pt-4 border-t border-slate-100 dark:border-slate-700/80 space-y-2 animate-fadeIn"
          >
            <div className="flex items-center justify-between">
              <label className="text-xs font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-wider flex items-center space-x-1">
                <Sparkles className="w-3.5 h-3.5 text-amber-500" />
                <span>AI Refinement Request</span>
              </label>
              <button
                type="button"
                onClick={() => setShowRefineDrawer(false)}
                className="text-xs text-slate-400 hover:text-slate-600 dark:hover:text-slate-200"
              >
                Close
              </button>
            </div>

            <div className="flex gap-2">
              <input
                type="text"
                value={refineInput}
                onChange={(e) => setRefineInput(e.target.value)}
                placeholder='e.g., "Add more seafood food stops on Day 1" or "Swap Day 2 museum for a park"'
                disabled={isRefining}
                className="flex-1 px-4 py-2.5 text-xs sm:text-sm bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
              <button
                type="submit"
                disabled={isRefining || !refineInput.trim()}
                className="px-5 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-semibold text-xs sm:text-sm disabled:opacity-50 transition-all cursor-pointer"
              >
                {isRefining ? 'Updating...' : 'Apply AI Change'}
              </button>
            </div>
          </form>
        )}
      </div>

      {/* Category Filter Toolbar */}
      <div className="flex flex-wrap items-center justify-between gap-3 px-2">
        <div className="flex items-center space-x-2 text-xs font-semibold text-slate-500 dark:text-slate-400">
          <Filter className="w-3.5 h-3.5 text-blue-500" />
          <span>Filter Stops by Category:</span>
        </div>

        <div className="flex flex-wrap items-center gap-1.5">
          <button
            onClick={() => setActiveCategoryFilter('all')}
            className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-all cursor-pointer ${
              activeCategoryFilter === 'all'
                ? 'bg-blue-600 text-white shadow-sm'
                : 'bg-white dark:bg-slate-800 text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-700 border border-slate-200 dark:border-slate-700'
            }`}
          >
            All Stops ({stats.totalStops})
          </button>
          <button
            onClick={() => setActiveCategoryFilter('food')}
            className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-all cursor-pointer ${
              activeCategoryFilter === 'food'
                ? 'bg-amber-500 text-white shadow-sm'
                : 'bg-white dark:bg-slate-800 text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-700 border border-slate-200 dark:border-slate-700'
            }`}
          >
            Food & Dining ({stats.categoryCounts.food})
          </button>
          <button
            onClick={() => setActiveCategoryFilter('museum')}
            className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-all cursor-pointer ${
              activeCategoryFilter === 'museum'
                ? 'bg-purple-600 text-white shadow-sm'
                : 'bg-white dark:bg-slate-800 text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-700 border border-slate-200 dark:border-slate-700'
            }`}
          >
            Culture ({stats.categoryCounts.museum})
          </button>
          <button
            onClick={() => setActiveCategoryFilter('outdoor')}
            className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-all cursor-pointer ${
              activeCategoryFilter === 'outdoor'
                ? 'bg-emerald-600 text-white shadow-sm'
                : 'bg-white dark:bg-slate-800 text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-700 border border-slate-200 dark:border-slate-700'
            }`}
          >
            Outdoors ({stats.categoryCounts.outdoor})
          </button>
        </div>
      </div>

      {/* Day Cards List */}
      <div className="space-y-4">
        {filteredTrip.days.map((day, idx) => (
          <DayCard
            key={`day-${day.day}-${idx}`}
            day={day}
            dayIndex={idx}
            totalDays={trip.days.length}
            onRemoveDay={() => handleRemoveDay(idx)}
            onUpdateDay={(updated) => handleUpdateDay(idx, updated)}
          />
        ))}
      </div>

      {/* Add Day Button */}
      <div className="pt-2 flex justify-center">
        <button
          onClick={handleAddDay}
          className="inline-flex items-center space-x-2 px-6 py-3.5 rounded-2xl bg-white dark:bg-slate-800 border-2 border-dashed border-slate-300 dark:border-slate-700 hover:border-blue-500 dark:hover:border-blue-500 text-slate-700 dark:text-slate-200 hover:text-blue-600 dark:hover:text-blue-400 font-bold text-sm shadow-sm transition-all cursor-pointer"
        >
          <Plus className="w-5 h-5 text-blue-500" />
          <span>Add Extra Day to Itinerary</span>
        </button>
      </div>
    </div>
  );
};

