import React from 'react';
import { ShieldAlert, RotateCcw } from 'lucide-react';

interface LmsErrorBoundaryProps {
  children: React.ReactNode;
  error: Error | null;
  isDark: boolean;
  isNe: boolean;
  onReset?: () => void;
}

export const LmsErrorBoundary: React.FC<LmsErrorBoundaryProps> = ({
  children,
  error,
  isDark,
  isNe,
  onReset,
}) => {
  if (error) {
    let parsedFriendly = error.message || 'Unexpected Firestore LMS error occurred.';
    try {
      const parsed = JSON.parse(parsedFriendly);
      if (parsed?.error) {
        parsedFriendly = `${parsed.operationType?.toUpperCase() || 'SYNC'} (${parsed.path || 'academy'}): ${parsed.error}`;
      }
    } catch {
      // plain string error
    }

    return (
      <div
        className={`rounded-2xl border p-6 sm:p-8 text-center space-y-4 mx-auto max-w-2xl ${
          isDark
            ? 'border-rose-500/40 bg-rose-950/20 text-slate-100'
            : 'border-rose-200 bg-rose-50 text-slate-900'
        }`}
      >
        <ShieldAlert className="h-10 w-10 text-rose-500 mx-auto" />
        <h3 className="text-lg font-bold font-display">
          {isNe
            ? 'Firebase LMS सिङ्क गर्न समस्या आयो'
            : 'Firebase LMS Synchronization Notice'}
        </h3>
        <p className="text-xs font-mono max-w-xl mx-auto break-words opacity-85">
          {parsedFriendly}
        </p>
        <button
          type="button"
          onClick={() => onReset?.()}
          className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-cyan-600 text-white text-xs font-semibold cursor-pointer"
        >
          <RotateCcw className="h-3.5 w-3.5" />
          <span>{isNe ? 'फेरि प्रयास गर्नुहोस्' : 'Retry Connection'}</span>
        </button>
      </div>
    );
  }

  return <>{children}</>;
};
