import { useState, useRef, useCallback, useEffect, Dispatch, SetStateAction } from 'react';
import { TripData } from '../types';
import { validateTripData } from '../utils/validation';

interface UseTripGeneratorReturn {
  isLoading: boolean;
  error: string | null;
  isTimeout: boolean;
  tripData: TripData | null;
  generateTrip: (prompt: string, currentTrip?: TripData | null) => Promise<TripData | null>;
  retryLastPrompt: () => Promise<TripData | null>;
  cancelRequest: () => void;
  setTripData: Dispatch<SetStateAction<TripData | null>>;
  resetError: () => void;
}

export function useTripGenerator(initialTrip: TripData | null = null): UseTripGeneratorReturn {
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);
  const [isTimeout, setIsTimeout] = useState<boolean>(false);
  const [tripData, setTripData] = useState<TripData | null>(initialTrip);

  const abortControllerRef = useRef<AbortController | null>(null);
  const timeoutIdRef = useRef<NodeJS.Timeout | null>(null);
  const isMountedRef = useRef<boolean>(true);

  // Store last prompt & currentTrip for retry capability
  const lastPromptRef = useRef<string>('');
  const lastCurrentTripRef = useRef<TripData | null>(null);

  useEffect(() => {
    isMountedRef.current = true;
    return () => {
      isMountedRef.current = false;
      if (abortControllerRef.current) {
        abortControllerRef.current.abort();
      }
      if (timeoutIdRef.current) {
        clearTimeout(timeoutIdRef.current);
      }
    };
  }, []);

  const resetError = useCallback(() => {
    setError(null);
    setIsTimeout(false);
  }, []);

  const cancelRequest = useCallback(() => {
    if (abortControllerRef.current) {
      abortControllerRef.current.abort();
      abortControllerRef.current = null;
    }
    if (timeoutIdRef.current) {
      clearTimeout(timeoutIdRef.current);
      timeoutIdRef.current = null;
    }
    if (isMountedRef.current) {
      setIsLoading(false);
    }
  }, []);

  const generateTrip = useCallback(
    async (prompt: string, currentTrip: TripData | null = null): Promise<TripData | null> => {
      if (!prompt.trim()) {
        setError('Please enter a trip prompt (e.g., "3 days in Paris with focus on art and food").');
        return null;
      }

      // Abort previous in-flight request to prevent race conditions
      if (abortControllerRef.current) {
        abortControllerRef.current.abort();
      }

      if (timeoutIdRef.current) {
        clearTimeout(timeoutIdRef.current);
      }

      // Save for retries
      lastPromptRef.current = prompt;
      lastCurrentTripRef.current = currentTrip;

      const controller = new AbortController();
      abortControllerRef.current = controller;

      if (isMountedRef.current) {
        setIsLoading(true);
        setError(null);
        setIsTimeout(false);
      }

      // Set 30-second timeout guard
      timeoutIdRef.current = setTimeout(() => {
        if (abortControllerRef.current === controller) {
          controller.abort('TIMEOUT');
          if (isMountedRef.current) {
            setIsTimeout(true);
            setError('The model is taking longer than expected. Please retry.');
            setIsLoading(false);
          }
        }
      }, 30000);

      try {
        const response = await fetch('/api/generate-trip', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
          },
          body: JSON.stringify({
            prompt: prompt.trim(),
            currentTrip,
          }),
          signal: controller.signal,
        });

        // Clear timeout as response received
        if (timeoutIdRef.current) {
          clearTimeout(timeoutIdRef.current);
          timeoutIdRef.current = null;
        }

        const contentType = response.headers.get('content-type') || '';
        let data: any = null;

        if (contentType.includes('application/json')) {
          data = await response.json();
        } else {
          const text = await response.text();
          console.error('Non-JSON response received:', text);
          throw new Error('Server returned an invalid response format. Please try again.');
        }

        if (!response.ok) {
          throw new Error(data?.error || 'Failed to generate itinerary. Server returned error.');
        }

        if (!data || !data.success || !data.trip) {
          throw new Error(data?.error || 'The AI returned an incomplete itinerary. Please try again.');
        }

        // Validate on client side as well
        const validated = validateTripData(data.trip);

        if (isMountedRef.current) {
          setTripData(validated);
          setIsLoading(false);
          setError(null);
          setIsTimeout(false);
        }

        return validated;
      } catch (err: any) {
        // Clear timeout
        if (timeoutIdRef.current) {
          clearTimeout(timeoutIdRef.current);
          timeoutIdRef.current = null;
        }

        // If request was aborted because a new one started or component unmounted, do nothing
        if (err.name === 'AbortError' || controller.signal.aborted) {
          if (controller.signal.reason === 'TIMEOUT' || isTimeout) {
            // Timeout handled above
            return null;
          }
          console.log('Trip generation request aborted.');
          return null;
        }

        console.error('Trip generation error:', err);

        if (isMountedRef.current) {
          setIsLoading(false);
          const friendlyMessage =
            err.message || 'An unexpected error occurred while generating your itinerary. Please try again.';
          setError(friendlyMessage);
        }
        return null;
      } finally {
        if (abortControllerRef.current === controller) {
          abortControllerRef.current = null;
        }
      }
    },
    [isTimeout]
  );

  const retryLastPrompt = useCallback(async (): Promise<TripData | null> => {
    if (!lastPromptRef.current) {
      setError('No previous prompt to retry.');
      return null;
    }
    return generateTrip(lastPromptRef.current, lastCurrentTripRef.current);
  }, [generateTrip]);

  return {
    isLoading,
    error,
    isTimeout,
    tripData,
    generateTrip,
    retryLastPrompt,
    cancelRequest,
    setTripData,
    resetError,
  };
}
