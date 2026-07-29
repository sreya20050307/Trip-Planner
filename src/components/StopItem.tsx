import React, { useState } from 'react';
import {
  Utensils,
  Landmark,
  Compass,
  Bus,
  Sparkles,
  Trash2,
  ChevronUp,
  ChevronDown,
  Edit3,
  Check,
  X,
  Clock,
  MapPin,
  Tag,
} from 'lucide-react';
import { TripStop, StopType } from '../types';

interface StopItemProps {
  stop: TripStop;
  index: number;
  totalStops: number;
  onRemove: () => void;
  onMoveUp: () => void;
  onMoveDown: () => void;
  onUpdate: (updatedStop: TripStop) => void;
}

const TYPE_CONFIG: Record<
  StopType,
  {
    label: string;
    bg: string;
    text: string;
    border: string;
    badgeBg: string;
    icon: React.FC<{ className?: string }>;
  }
> = {
  food: {
    label: 'Food & Dining',
    bg: 'bg-amber-500',
    badgeBg: 'bg-amber-50 dark:bg-amber-950/60',
    text: 'text-amber-700 dark:text-amber-300',
    border: 'border-amber-200 dark:border-amber-800/60',
    icon: Utensils,
  },
  museum: {
    label: 'Culture & Museum',
    bg: 'bg-purple-500',
    badgeBg: 'bg-purple-50 dark:bg-purple-950/60',
    text: 'text-purple-700 dark:text-purple-300',
    border: 'border-purple-200 dark:border-purple-800/60',
    icon: Landmark,
  },
  outdoor: {
    label: 'Outdoor & Nature',
    bg: 'bg-emerald-500',
    badgeBg: 'bg-emerald-50 dark:bg-emerald-950/60',
    text: 'text-emerald-700 dark:text-emerald-300',
    border: 'border-emerald-200 dark:border-emerald-800/60',
    icon: Compass,
  },
  transport: {
    label: 'Transit',
    bg: 'bg-blue-500',
    badgeBg: 'bg-blue-50 dark:bg-blue-950/60',
    text: 'text-blue-700 dark:text-blue-300',
    border: 'border-blue-200 dark:border-blue-800/60',
    icon: Bus,
  },
  other: {
    label: 'Activity',
    bg: 'bg-slate-500',
    badgeBg: 'bg-slate-100 dark:bg-slate-800',
    text: 'text-slate-700 dark:text-slate-300',
    border: 'border-slate-200 dark:border-slate-700',
    icon: Sparkles,
  },
};

export const StopItem: React.FC<StopItemProps> = ({
  stop,
  index,
  totalStops,
  onRemove,
  onMoveUp,
  onMoveDown,
  onUpdate,
}) => {
  const [isEditing, setIsEditing] = useState(false);
  const [editTime, setEditTime] = useState(stop.time);
  const [editLocation, setEditLocation] = useState(stop.location);
  const [editDescription, setEditDescription] = useState(stop.description);
  const [editType, setEditType] = useState<StopType>(stop.type);

  const typeInfo = TYPE_CONFIG[stop.type] || TYPE_CONFIG.other;
  const TypeIcon = typeInfo.icon;

  const handleSave = () => {
    onUpdate({
      ...stop,
      time: editTime.trim() || 'TBD',
      location: editLocation.trim() || 'Unspecified Location',
      description: editDescription.trim() || 'No description provided.',
      type: editType,
    });
    setIsEditing(false);
  };

  const handleCancel = () => {
    setEditTime(stop.time);
    setEditLocation(stop.location);
    setEditDescription(stop.description);
    setEditType(stop.type);
    setIsEditing(false);
  };

  return (
    <div className="relative pl-6 sm:pl-8 group">
      {/* Vertical Timeline Connecting Line */}
      {index < totalStops - 1 && (
        <div className="absolute left-[11px] sm:left-[15px] top-8 bottom-0 w-0.5 bg-slate-200 dark:bg-slate-700/80 group-hover:bg-blue-400 transition-colors" />
      )}

      {/* Timeline Node Bullet */}
      <div
        className={`absolute left-0 top-3.5 w-6 h-6 sm:w-8 sm:h-8 rounded-full ${typeInfo.bg} text-white flex items-center justify-center shadow-md ring-4 ring-white dark:ring-slate-900 z-10 transition-transform group-hover:scale-110`}
      >
        <TypeIcon className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
      </div>

      <div className="bg-white dark:bg-slate-800/90 rounded-2xl p-4 sm:p-5 border border-slate-200/80 dark:border-slate-700/80 hover:border-blue-400/80 dark:hover:border-blue-500/80 transition-all shadow-sm hover:shadow-md">
        {isEditing ? (
          /* Edit Mode Form */
          <div className="space-y-3">
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              <div>
                <label className="block text-xs font-semibold text-slate-500 dark:text-slate-400 mb-1">
                  Time
                </label>
                <input
                  type="text"
                  value={editTime}
                  onChange={(e) => setEditTime(e.target.value)}
                  placeholder="e.g., 10:00 AM"
                  className="w-full px-3 py-1.5 text-xs sm:text-sm bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-500 dark:text-slate-400 mb-1">
                  Location
                </label>
                <input
                  type="text"
                  value={editLocation}
                  onChange={(e) => setEditLocation(e.target.value)}
                  placeholder="e.g., Eiffel Tower"
                  className="w-full px-3 py-1.5 text-xs sm:text-sm bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-500 dark:text-slate-400 mb-1">
                  Category
                </label>
                <select
                  value={editType}
                  onChange={(e) => setEditType(e.target.value as StopType)}
                  className="w-full px-3 py-1.5 text-xs sm:text-sm bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                >
                  <option value="food">Food & Dining</option>
                  <option value="museum">Culture & Museum</option>
                  <option value="outdoor">Outdoor & Nature</option>
                  <option value="transport">Transit</option>
                  <option value="other">Activity</option>
                </select>
              </div>
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-500 dark:text-slate-400 mb-1">
                Description
              </label>
              <textarea
                value={editDescription}
                onChange={(e) => setEditDescription(e.target.value)}
                rows={2}
                className="w-full px-3 py-1.5 text-xs sm:text-sm bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 resize-none"
              />
            </div>

            <div className="flex justify-end space-x-2 pt-1">
              <button
                onClick={handleCancel}
                className="inline-flex items-center space-x-1 px-3 py-1.5 text-xs rounded-lg text-slate-600 dark:text-slate-300 bg-slate-100 dark:bg-slate-700 hover:bg-slate-200 dark:hover:bg-slate-600 transition-colors"
              >
                <X className="w-3.5 h-3.5" />
                <span>Cancel</span>
              </button>
              <button
                onClick={handleSave}
                className="inline-flex items-center space-x-1 px-3 py-1.5 text-xs rounded-lg text-white bg-blue-600 hover:bg-blue-700 font-medium transition-colors"
              >
                <Check className="w-3.5 h-3.5" />
                <span>Save Changes</span>
              </button>
            </div>
          </div>
        ) : (
          /* Normal Display Mode */
          <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-3">
            {/* Main Content Area */}
            <div className="flex-1 space-y-2">
              {/* Badges row: Time + Category */}
              <div className="flex flex-wrap items-center gap-2">
                <span className="inline-flex items-center text-xs font-semibold px-2.5 py-1 rounded-md bg-slate-100 dark:bg-slate-700/80 text-slate-700 dark:text-slate-200 border border-slate-200 dark:border-slate-600">
                  <Clock className="w-3 h-3 mr-1 text-slate-500 dark:text-slate-400" />
                  {stop.time || 'TBD'}
                </span>

                <span
                  className={`inline-flex items-center text-xs font-medium px-2.5 py-1 rounded-md border ${typeInfo.badgeBg} ${typeInfo.text} ${typeInfo.border}`}
                >
                  <TypeIcon className="w-3 h-3 mr-1" />
                  {typeInfo.label}
                </span>

                {stop.cost && (
                  <span className="inline-flex items-center text-xs font-medium px-2 py-0.5 rounded bg-emerald-50 dark:bg-emerald-950/60 text-emerald-700 dark:text-emerald-300 border border-emerald-200 dark:border-emerald-800">
                    <Tag className="w-3 h-3 mr-1" />
                    {stop.cost}
                  </span>
                )}
              </div>

              {/* Location Title */}
              <h4 className="text-base font-bold text-slate-900 dark:text-white flex items-center space-x-1.5 pt-0.5">
                <MapPin className="w-4 h-4 text-blue-600 dark:text-blue-400 flex-shrink-0" />
                <span>{stop.location}</span>
              </h4>

              {/* Description */}
              <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed pl-5">
                {stop.description}
              </p>

              {stop.notes && (
                <p className="text-xs text-amber-800 dark:text-amber-300 bg-amber-50/90 dark:bg-amber-950/50 px-3 py-1.5 rounded-lg border border-amber-200/60 dark:border-amber-900/60 mt-1 pl-5 font-medium">
                  💡 Tip: {stop.notes}
                </p>
              )}
            </div>

            {/* Action Toolbar */}
            <div className="flex sm:flex-col items-center justify-end gap-1 pt-2 sm:pt-0 border-t sm:border-t-0 border-slate-100 dark:border-slate-700/60">
              {/* Reorder Buttons */}
              <div className="flex sm:flex-col items-center gap-0.5">
                <button
                  type="button"
                  onClick={onMoveUp}
                  disabled={index === 0}
                  title="Move Up"
                  className="p-1 rounded text-slate-400 hover:text-blue-600 dark:hover:text-blue-400 hover:bg-slate-100 dark:hover:bg-slate-700 disabled:opacity-30 disabled:hover:bg-transparent transition-colors cursor-pointer"
                >
                  <ChevronUp className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  onClick={onMoveDown}
                  disabled={index === totalStops - 1}
                  title="Move Down"
                  className="p-1 rounded text-slate-400 hover:text-blue-600 dark:hover:text-blue-400 hover:bg-slate-100 dark:hover:bg-slate-700 disabled:opacity-30 disabled:hover:bg-transparent transition-colors cursor-pointer"
                >
                  <ChevronDown className="w-4 h-4" />
                </button>
              </div>

              <div className="h-4 w-px sm:w-4 sm:h-px bg-slate-200 dark:bg-slate-700 mx-1 sm:my-1" />

              {/* Edit Button */}
              <button
                type="button"
                onClick={() => setIsEditing(true)}
                title="Edit Stop"
                className="p-1.5 rounded text-slate-400 hover:text-slate-700 dark:hover:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-700 transition-colors cursor-pointer"
              >
                <Edit3 className="w-4 h-4" />
              </button>

              {/* Trash Delete Button */}
              <button
                type="button"
                onClick={onRemove}
                title="Remove Stop"
                className="p-1.5 rounded text-slate-400 hover:text-rose-600 dark:hover:text-rose-400 hover:bg-rose-50 dark:hover:bg-rose-950/50 transition-colors cursor-pointer"
              >
                <Trash2 className="w-4 h-4" />
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

