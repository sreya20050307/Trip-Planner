import React, { useState, useMemo } from 'react';
import { TripData, StopType } from '../types';
import { MapPin, Search, ExternalLink, Clock, Tag, Filter, Compass, Utensils, Landmark, Bus, Sparkles } from 'lucide-react';

interface DestinationHighlightsProps {
  trip: TripData;
}

export const DestinationHighlights: React.FC<DestinationHighlightsProps> = ({ trip }) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedType, setSelectedType] = useState<StopType | 'all'>('all');

  const allStops = useMemo(() => {
    const list: { stop: any; dayNumber: number; dayTitle?: string }[] = [];
    trip.days.forEach((day) => {
      day.stops.forEach((stop) => {
        list.push({
          stop,
          dayNumber: day.day,
          dayTitle: day.title,
        });
      });
    });
    return list;
  }, [trip]);

  const filteredStops = useMemo(() => {
    return allStops.filter((item) => {
      const matchesSearch =
        item.stop.location.toLowerCase().includes(searchQuery.toLowerCase()) ||
        item.stop.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
        (item.stop.notes && item.stop.notes.toLowerCase().includes(searchQuery.toLowerCase()));

      const matchesType = selectedType === 'all' || item.stop.type === selectedType;

      return matchesSearch && matchesType;
    });
  }, [allStops, searchQuery, selectedType]);

  const getTypeIcon = (type: StopType) => {
    switch (type) {
      case 'food':
        return <Utensils className="w-4 h-4 text-amber-500" />;
      case 'museum':
        return <Landmark className="w-4 h-4 text-purple-500" />;
      case 'outdoor':
        return <Compass className="w-4 h-4 text-emerald-500" />;
      case 'transport':
        return <Bus className="w-4 h-4 text-blue-500" />;
      default:
        return <Sparkles className="w-4 h-4 text-slate-500" />;
    }
  };

  return (
    <div className="space-y-6">
      {/* Header Banner */}
      <div className="bg-white dark:bg-slate-800 rounded-3xl p-6 sm:p-8 border border-slate-200/90 dark:border-slate-700/80 shadow-xl shadow-slate-100/80 dark:shadow-none space-y-4">
        <div>
          <span className="inline-flex items-center text-xs font-bold px-3 py-1 rounded-full bg-blue-50 dark:bg-blue-950/80 text-blue-600 dark:text-blue-400 border border-blue-200 dark:border-blue-800 mb-2">
            <Compass className="w-3.5 h-3.5 mr-1" /> Destination Explorer
          </span>
          <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white tracking-tight">
            Spot Highlights & Places
          </h2>
          <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400">
            Interactive catalogue of all {allStops.length} stops included in {trip.tripName}.
          </p>
        </div>

        {/* Search and Filter Controls */}
        <div className="flex flex-col md:flex-row items-center gap-3 pt-2">
          {/* Search Box */}
          <div className="relative flex-1 w-full">
            <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-3" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search spots, food, activities..."
              className="w-full pl-10 pr-4 py-2 text-xs sm:text-sm bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-2xl focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>

          {/* Type Filter Buttons */}
          <div className="flex flex-wrap items-center gap-1.5 w-full md:w-auto">
            <button
              onClick={() => setSelectedType('all')}
              className={`px-3 py-2 rounded-xl text-xs font-semibold cursor-pointer transition-all ${
                selectedType === 'all'
                  ? 'bg-blue-600 text-white shadow-sm'
                  : 'bg-slate-100 dark:bg-slate-700 text-slate-600 dark:text-slate-300'
              }`}
            >
              All ({allStops.length})
            </button>
            <button
              onClick={() => setSelectedType('food')}
              className={`px-3 py-2 rounded-xl text-xs font-semibold cursor-pointer transition-all ${
                selectedType === 'food'
                  ? 'bg-amber-500 text-white shadow-sm'
                  : 'bg-slate-100 dark:bg-slate-700 text-slate-600 dark:text-slate-300'
              }`}
            >
              Food
            </button>
            <button
              onClick={() => setSelectedType('museum')}
              className={`px-3 py-2 rounded-xl text-xs font-semibold cursor-pointer transition-all ${
                selectedType === 'museum'
                  ? 'bg-purple-600 text-white shadow-sm'
                  : 'bg-slate-100 dark:bg-slate-700 text-slate-600 dark:text-slate-300'
              }`}
            >
              Culture
            </button>
            <button
              onClick={() => setSelectedType('outdoor')}
              className={`px-3 py-2 rounded-xl text-xs font-semibold cursor-pointer transition-all ${
                selectedType === 'outdoor'
                  ? 'bg-emerald-600 text-white shadow-sm'
                  : 'bg-slate-100 dark:bg-slate-700 text-slate-600 dark:text-slate-300'
              }`}
            >
              Outdoor
            </button>
          </div>
        </div>
      </div>

      {/* Grid of Cards */}
      {filteredStops.length === 0 ? (
        <div className="text-center py-12 bg-white dark:bg-slate-800 rounded-3xl border border-slate-200 dark:border-slate-700">
          <MapPin className="w-10 h-10 text-slate-300 mx-auto mb-2" />
          <h3 className="text-sm font-bold text-slate-700 dark:text-slate-300">No matching spots found</h3>
          <p className="text-xs text-slate-400 mt-1">Try tweaking your search term or category filter.</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {filteredStops.map((item, idx) => {
            const mapsUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
              `${item.stop.location} ${trip.destination || ''}`
            )}`;

            return (
              <div
                key={idx}
                className="bg-white dark:bg-slate-800 rounded-3xl p-5 border border-slate-200/80 dark:border-slate-700/80 hover:border-blue-400/80 dark:hover:border-blue-500/80 transition-all shadow-sm hover:shadow-md flex flex-col justify-between space-y-3"
              >
                <div className="space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="inline-flex items-center text-[11px] font-bold px-2.5 py-0.5 rounded-full bg-slate-100 dark:bg-slate-700/80 text-slate-700 dark:text-slate-200">
                      Day {item.dayNumber}
                    </span>

                    <div className="flex items-center space-x-1.5 text-xs text-slate-500">
                      {getTypeIcon(item.stop.type)}
                      <span className="capitalize font-semibold text-[11px]">{item.stop.type}</span>
                    </div>
                  </div>

                  <h3 className="text-base font-bold text-slate-900 dark:text-white flex items-center space-x-1.5">
                    <MapPin className="w-4 h-4 text-blue-500 flex-shrink-0" />
                    <span>{item.stop.location}</span>
                  </h3>

                  <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
                    {item.stop.description}
                  </p>

                  {item.stop.notes && (
                    <div className="text-[11px] bg-amber-50/90 dark:bg-amber-950/40 text-amber-800 dark:text-amber-300 px-3 py-1.5 rounded-xl border border-amber-200/50 dark:border-amber-900/50 italic">
                      💡 {item.stop.notes}
                    </div>
                  )}
                </div>

                <div className="pt-2 border-t border-slate-100 dark:border-slate-700/60 flex items-center justify-between text-xs text-slate-500">
                  <span className="flex items-center">
                    <Clock className="w-3.5 h-3.5 mr-1" />
                    {item.stop.time || 'Flexible'}
                  </span>

                  <a
                    href={mapsUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center space-x-1 px-3 py-1.5 rounded-xl bg-blue-50 dark:bg-blue-950/60 text-blue-600 dark:text-blue-400 font-semibold hover:bg-blue-100 transition-colors"
                  >
                    <span>View Map</span>
                    <ExternalLink className="w-3 h-3" />
                  </a>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
};
