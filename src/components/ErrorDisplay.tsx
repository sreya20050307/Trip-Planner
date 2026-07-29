import React, { useState } from 'react';
import { AlertTriangle, RotateCcw, ChevronDown, ChevronUp, RefreshCw, XCircle } from 'lucide-react';

interface ErrorDisplayProps {
  error: string;
  isTimeout?: boolean;
  onRetry: () => void;
  onReset: () => void;
}

export const ErrorDisplay: React.FC<ErrorDisplayProps> = ({
  error,
  isTimeout = false,
  onRetry,
  onReset,
}) => {
  const [showDetails, setShowDetails] = useState(false);

  return (
    <div className="w-full max-w-2xl mx-auto bg-white dark:bg-slate-800 rounded-2xl border-2 border-rose-200 dark:border-rose-900/60 p-6 sm:p-8 shadow-xl shadow-rose-100/30 dark:shadow-none space-y-5 animate-fadeIn">
      <div className="flex items-start space-x-4">
        <div className="p-3 rounded-2xl bg-rose-100 dark:bg-rose-950/80 text-rose-600 dark:text-rose-400 flex-shrink-0">
          <AlertTriangle className="w-7 h-7" />
        </div>

        <div className="space-y-2 flex-1">
          <h3 className="text-lg font-bold text-slate-900 dark:text-white">
            {isTimeout ? 'Request Timed Out' : 'Generation Failed'}
          </h3>

          <p className="text-sm text-slate-700 dark:text-slate-300 font-medium leading-relaxed">
            {error}
          </p>

          <p className="text-xs text-slate-500 dark:text-slate-400">
            {isTimeout
              ? 'The AI model took longer than 15 seconds to respond. You can try resending the prompt or refining your request.'
              : 'Our strict schema validator caught an incomplete response or network issue. No corrupt itinerary was rendered.'}
          </p>
        </div>
      </div>

      {/* Action Buttons */}
      <div className="flex flex-col sm:flex-row items-center justify-end gap-3 pt-2 border-t border-slate-100 dark:border-slate-700">
        <button
          type="button"
          onClick={() => setShowDetails(!showDetails)}
          className="w-full sm:w-auto text-xs text-slate-500 hover:text-slate-700 dark:hover:text-slate-300 flex items-center justify-center space-x-1 py-2 px-3"
        >
          <span>{showDetails ? 'Hide technical details' : 'Show technical details'}</span>
          {showDetails ? <ChevronUp className="w-3.5 h-3.5" /> : <ChevronDown className="w-3.5 h-3.5" />}
        </button>

        <div className="flex items-center space-x-2 w-full sm:w-auto">
          <button
            type="button"
            onClick={onReset}
            className="flex-1 sm:flex-none px-4 py-2.5 rounded-xl bg-slate-100 dark:bg-slate-700 hover:bg-slate-200 dark:hover:bg-slate-600 text-slate-700 dark:text-slate-200 text-xs sm:text-sm font-semibold transition-colors cursor-pointer"
          >
            Clear Error
          </button>

          <button
            type="button"
            onClick={onRetry}
            className="flex-1 sm:flex-none inline-flex items-center justify-center space-x-2 px-5 py-2.5 rounded-xl bg-rose-600 hover:bg-rose-700 text-white text-xs sm:text-sm font-semibold shadow-md shadow-rose-500/20 transition-all cursor-pointer"
          >
            <RotateCcw className="w-4 h-4" />
            <span>Retry Prompt</span>
          </button>
        </div>
      </div>

      {/* Technical Details Accordion */}
      {showDetails && (
        <div className="p-3 bg-slate-50 dark:bg-slate-900/80 rounded-xl border border-slate-200 dark:border-slate-700 text-xs font-mono text-slate-600 dark:text-slate-400 break-all overflow-x-auto">
          <p className="font-semibold text-slate-700 dark:text-slate-300 mb-1">Diagnostic Log:</p>
          <div>Timestamp: {new Date().toISOString()}</div>
          <div>Error Message: {error}</div>
          <div>Timeout Triggered: {isTimeout ? 'Yes (15000ms limit)' : 'No'}</div>
          <div>Validation: Strict validateTripData() schema enforcement active</div>
        </div>
      )}
    </div>
  );
};
