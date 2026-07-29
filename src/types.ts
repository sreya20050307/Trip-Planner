/**
 * Trip Planner AI Type Definitions
 */

export type ThemePreset = 'nord' | 'sunset' | 'emerald' | 'cyber' | 'oceanic';

export type ActiveViewMode = 'itinerary' | 'budget' | 'highlights' | 'packing';

export type StopType = 'food' | 'museum' | 'outdoor' | 'transport' | 'other';

export interface TripStop {
  id: string;
  time: string;
  location: string;
  description: string;
  type: StopType;
  cost?: string;
  notes?: string;
}

export interface TripDay {
  day: number;
  title?: string;
  theme?: string;
  stops: TripStop[];
}

export interface TripData {
  tripName: string;
  destination?: string;
  summary?: string;
  days: TripDay[];
}

export interface GenerationState {
  isLoading: boolean;
  error: string | null;
  isTimeout: boolean;
  rawError?: string;
}

