import React from 'react';
import { AlertTriangle, RotateCcw } from 'lucide-react';
import { Language, ThemeMode } from '../../types';

interface RouteErrorBoundaryProps {
  children: React.ReactNode;
  resetKey?: string;
  theme: ThemeMode;
  language: Language;
  onNavigateHome?: () => void;
}

interface RouteErrorBoundaryState {
  error: Error | null;
}

export class RouteErrorBoundary extends React.Component<
  RouteErrorBoundaryProps,
  RouteErrorBoundaryState
> {
  declare readonly props: Readonly<RouteErrorBoundaryProps>;
  state: RouteErrorBoundaryState = { error: null };
  declare setState: (
    nextState:
      | Partial<RouteErrorBoundaryState>
      | ((prev: RouteErrorBoundaryState) => Partial<RouteErrorBoundaryState> | null)
  ) => void;

  constructor(props: RouteErrorBoundaryProps) {
    super(props);
    this.state = { error: null };
  }

  static getDerivedStateFromError(error: Error): RouteErrorBoundaryState {
    return { error };
  }

  componentDidUpdate(prevProps: RouteErrorBoundaryProps): void {
    if (prevProps.resetKey !== this.props.resetKey && this.state.error) {
      this.setState({ error: null });
    }
  }

  render(): React.ReactNode {
    const { error } = this.state;
    if (!error) {
      return this.props.children;
    }

    const isDark = this.props.theme === 'dark';
    const isNe = this.props.language === 'ne';

    return (
      <div className="mx-auto w-full max-w-2xl px-4 py-12">
        <div
          className={`rounded-2xl border p-6 sm:p-8 text-center space-y-4 ${
            isDark
              ? 'border-amber-400/30 bg-[#0A162D] text-slate-100'
              : 'border-[#DCE8F8] bg-white text-[#0A254E]'
          }`}
        >
          <AlertTriangle className="h-10 w-10 text-amber-500 mx-auto" aria-hidden="true" />
          <h2 className="text-lg font-bold font-display">
            {isNe
              ? 'यो खण्ड लोड गर्न अस्थायी समस्या आयो'
              : 'Temporary Module Loading Issue'}
          </h2>
          <p className="text-xs opacity-80 max-w-md mx-auto leading-relaxed">
            {isNe
              ? 'सर्भर रिफ्रेस वा नेटवर्क अवरोधले गर्दा मोड्युल खुल्न सकेन। कृपया पुनः प्रयास गर्नुहोस् वा पृष्ठ रिफ्रेस गर्नुहोस्।'
              : 'A transient network or server refresh interrupted loading this section. Retry below or refresh the page.'}
          </p>
          <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
            <button
              type="button"
              onClick={() => this.setState({ error: null })}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-[#0E63E5] hover:bg-[#1D75F5] text-white text-xs font-semibold cursor-pointer"
            >
              <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
              <span>{isNe ? 'पुनः प्रयास गर्नुहोस्' : 'Retry Section'}</span>
            </button>
            <button
              type="button"
              onClick={() => window.location.reload()}
              className={`inline-flex items-center gap-2 px-4 py-2 rounded-xl border text-xs font-semibold cursor-pointer ${
                isDark
                  ? 'border-white/15 bg-white/5 text-slate-100 hover:bg-white/10'
                  : 'border-[#DCE8F8] bg-[#F4F9FF] text-[#0A254E] hover:bg-[#E8F1FD]'
              }`}
            >
              <span>{isNe ? 'पृष्ठ रिफ्रेस गर्नुहोस्' : 'Refresh Page'}</span>
            </button>
            {this.props.onNavigateHome && (
              <button
                type="button"
                onClick={() => {
                  this.setState({ error: null });
                  this.props.onNavigateHome?.();
                }}
                className="text-xs font-semibold underline opacity-80 hover:opacity-100 cursor-pointer"
              >
                {isNe ? 'गृहपृष्ठ' : 'Home'}
              </button>
            )}
          </div>
        </div>
      </div>
    );
  }
}
