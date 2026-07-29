import React, { useState } from 'react';
import { ChevronDown, ChevronUp, Trash2, Plus, Calendar, MapPin } from 'lucide-react';
import { TripDay, TripStop } from '../types';
import { StopItem } from './StopItem';

interface DayCardProps {
  day: TripDay;
  dayIndex: number;
  totalDays: number;
  onRemoveDay: () => void;
  onUpdateDay: (updatedDay: TripDay) => void;
}

export const DayCard: React.FC<DayCardProps> = ({
  day,
  dayIndex,
  totalDays,
  onRemoveDay,
  onUpdateDay,
}) => {
  const [isExpanded, setIsExpanded] = useState<boolean>(true);

  // Stop mutation helpers
  const handleRemoveStop = (stopIndex: number) => {
    const updatedStops = day.stops.filter((_, idx) => idx !== stopIndex);
    onUpdateDay({ ...day, stops: updatedStops });
  };

  const handleMoveStopUp = (stopIndex: number) => {
    if (stopIndex === 0) return;
    const newStops = [...day.stops];
    const temp = newStops[stopIndex - 1];
    newStops[stopIndex - 1] = newStops[stopIndex];
    newStops[stopIndex] = temp;
    onUpdateDay({ ...day, stops: newStops });
  };

  const handleMoveStopDown = (stopIndex: number) => {
    if (stopIndex === day.stops.length - 1) return;
    const newStops = [...day.stops];
    const temp = newStops[stopIndex + 1];
    newStops[stopIndex + 1] = newStops[stopIndex];
    newStops[stopIndex] = temp;
    onUpdateDay({ ...day, stops: newStops });
  };

  const handleUpdateStop = (stopIndex: number, updatedStop: TripStop) => {
    const newStops = [...day.stops];
    newStops[stopIndex] = updatedStop;
    onUpdateDay({ ...day, stops: newStops });
  };

  const handleAddStop = () => {
    const newStop: TripStop = {
      id: `custom-stop-${Date.now()}`,
      time: '12:00 PM',
      location: 'New Place or Attraction',
      description: 'Custom activity added by traveler.',
      type: 'other',
    };
    onUpdateDay({ ...day, stops: [...day.stops, newStop] });
    setIsExpanded(true);
  };

  return (
    <div className="bg-white dark:bg-slate-800 rounded-2xl border border-slate-200/90 dark:border-slate-700/80 shadow-md shadow-slate-100 dark:shadow-none overflow-hidden transition-all">
      {/* Card Header Bar */}
      <div className="px-5 py-4 bg-slate-50/80 dark:bg-slate-800/90 border-b border-slate-200/80 dark:border-slate-700/80 flex items-center justify-between gap-3">
        <div
          onClick={() => setIsExpanded(!isExpanded)}
          className="flex items-center space-x-3 cursor-pointer flex-1 select-none"
        >
          <div className="w-9 h-9 rounded-xl bg-blue-600 text-white font-bold text-sm flex items-center justify-center shadow-sm flex-shrink-0">
            D{day.day}
          </div>

          <div className="min-w-0 flex-1">
            <div className="flex items-center space-x-2">
              <h3 className="font-bold text-base sm:text-lg text-slate-900 dark:text-white truncate">
                {day.title || `Day ${day.day}`}
              </h3>
            </div>
            {day.theme && (
              <p className="text-xs text-slate-500 dark:text-slate-400 truncate mt-0.5">
                Theme: {day.theme}
              </p>
            )}
          </div>

          <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-slate-200 dark:bg-slate-700 text-slate-700 dark:text-slate-300">
            {day.stops.length} {day.stops.length === 1 ? 'stop' : 'stops'}
          </span>
        </div>

        {/* Action Controls */}
        <div className="flex items-center space-x-1">
          {totalDays > 1 && (
            <button
              type="button"
              onClick={onRemoveDay}
              title="Delete Day"
              className="p-1.5 rounded-lg text-slate-400 hover:text-rose-600 dark:hover:text-rose-400 hover:bg-rose-50 dark:hover:bg-rose-950/50 transition-colors cursor-pointer"
            >
              <Trash2 className="w-4 h-4" />
            </button>
          )}

          <button
            type="button"
            onClick={() => setIsExpanded(!isExpanded)}
            title={isExpanded ? 'Collapse' : 'Expand'}
            className="p-1.5 rounded-lg text-slate-500 hover:text-slate-800 dark:hover:text-slate-200 hover:bg-slate-200/60 dark:hover:bg-slate-700 transition-colors cursor-pointer"
          >
            {isExpanded ? <ChevronUp className="w-5 h-5" /> : <ChevronDown className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Expanded Stop List */}
      {isExpanded && (
        <div className="p-4 sm:p-6 space-y-3.5 bg-slate-50/30 dark:bg-slate-900/40">
          {day.stops.length === 0 ? (
            <div className="text-center py-6 border-2 border-dashed border-slate-200 dark:border-slate-700 rounded-xl">
              <p className="text-xs text-slate-500 dark:text-slate-400 mb-2">
                No stops added for Day {day.day} yet.
              </p>
              <button
                onClick={handleAddStop}
                className="inline-flex items-center space-x-1 text-xs font-semibold text-blue-600 dark:text-blue-400 hover:underline"
              >
                <Plus className="w-3.5 h-3.5" />
                <span>Add First Stop</span>
              </button>
            </div>
          ) : (
            day.stops.map((stop, stopIdx) => (
              <StopItem
                key={stop.id || `stop-${stopIdx}`}
                stop={stop}
                index={stopIdx}
                totalStops={day.stops.length}
                onRemove={() => handleRemoveStop(stopIdx)}
                onMoveUp={() => handleMoveStopUp(stopIdx)}
                onMoveDown={() => handleMoveStopDown(stopIdx)}
                onUpdate={(updated) => handleUpdateStop(stopIdx, updated)}
              />
            ))
          )}

          {/* Add Stop Button at bottom of day */}
          <div className="pt-2">
            <button
              type="button"
              onClick={handleAddStop}
              className="w-full py-2.5 px-4 rounded-xl border border-dashed border-slate-300 dark:border-slate-700 hover:border-blue-500 dark:hover:border-blue-500 text-slate-600 dark:text-slate-300 hover:text-blue-600 dark:hover:text-blue-400 text-xs sm:text-sm font-semibold flex items-center justify-center space-x-1.5 transition-all bg-white/50 dark:bg-slate-800/50 hover:bg-blue-50/50 dark:hover:bg-blue-950/30 cursor-pointer"
            >
              <Plus className="w-4 h-4" />
              <span>Add Stop to Day {day.day}</span>
            </button>
          </div>
        </div>
      )}
    </div>
  );
};
