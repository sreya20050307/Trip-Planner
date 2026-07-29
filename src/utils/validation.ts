import { TripData, TripDay, TripStop, StopType } from '../types';

const VALID_TYPES: StopType[] = ['food', 'museum', 'outdoor', 'transport', 'other'];

/**
 * Validates and normalizes raw trip data returned by the AI.
 * Throws a user-friendly error message if validation fails.
 */
export function validateTripData(raw: any): TripData {
  if (!raw || typeof raw !== 'object') {
    console.error('Validation failed: Raw response is not an object', raw);
    throw new Error('The AI returned an incomplete itinerary. Please try again.');
  }

  if (!Array.isArray(raw.days) || raw.days.length === 0) {
    console.error('Validation failed: raw.days is not a non-empty array', raw);
    throw new Error('The AI returned an incomplete itinerary. Please try again.');
  }

  const tripName = typeof raw.tripName === 'string' && raw.tripName.trim()
    ? raw.tripName.trim()
    : 'Custom AI Trip Itinerary';

  const destination = typeof raw.destination === 'string' ? raw.destination.trim() : undefined;
  const summary = typeof raw.summary === 'string' ? raw.summary.trim() : undefined;

  const normalizedDays: TripDay[] = raw.days.map((dayObj: any, dayIdx: number) => {
    if (!dayObj || typeof dayObj !== 'object') {
      console.error(`Validation failed: Day at index ${dayIdx} is invalid`, dayObj);
      throw new Error('The AI returned an incomplete itinerary. Please try again.');
    }

    if (!Array.isArray(dayObj.stops)) {
      console.error(`Validation failed: Stops for day ${dayIdx + 1} is not an array`, dayObj);
      throw new Error('The AI returned an incomplete itinerary. Please try again.');
    }

    const dayNumber = typeof dayObj.day === 'number' && !isNaN(dayObj.day)
      ? dayObj.day
      : dayIdx + 1;

    const normalizedStops: TripStop[] = dayObj.stops.map((stopObj: any, stopIdx: number) => {
      if (!stopObj || typeof stopObj !== 'object') {
        console.error(`Validation failed: Stop ${stopIdx} in day ${dayNumber} is invalid`, stopObj);
        throw new Error('The AI returned an incomplete itinerary. Please try again.');
      }

      // Critical fields: location and description
      const location = typeof stopObj.location === 'string' ? stopObj.location.trim() : '';
      const description = typeof stopObj.description === 'string' ? stopObj.description.trim() : '';

      if (!location || !description) {
        console.error(
          `Validation failed: Stop ${stopIdx} in day ${dayNumber} missing location or description`,
          { location, description, stopObj }
        );
        throw new Error('The AI returned an incomplete itinerary. Please try again.');
      }

      // Fallback fields: time and type
      const time = (typeof stopObj.time === 'string' && stopObj.time.trim())
        ? stopObj.time.trim()
        : 'TBD';

      const rawType = typeof stopObj.type === 'string' ? stopObj.type.toLowerCase().trim() : '';
      const type: StopType = VALID_TYPES.includes(rawType as StopType)
        ? (rawType as StopType)
        : 'other';

      const id = typeof stopObj.id === 'string' && stopObj.id.trim()
        ? stopObj.id.trim()
        : `stop-${dayNumber}-${stopIdx}-${Math.random().toString(36).substring(2, 9)}`;

      const cost = typeof stopObj.cost === 'string' ? stopObj.cost.trim() : undefined;
      const notes = typeof stopObj.notes === 'string' ? stopObj.notes.trim() : undefined;

      return {
        id,
        time,
        location,
        description,
        type,
        cost,
        notes
      };
    });

    return {
      day: dayNumber,
      title: typeof dayObj.title === 'string' ? dayObj.title.trim() : `Day ${dayNumber}`,
      theme: typeof dayObj.theme === 'string' ? dayObj.theme.trim() : undefined,
      stops: normalizedStops
    };
  });

  return {
    tripName,
    destination,
    summary,
    days: normalizedDays
  };
}
