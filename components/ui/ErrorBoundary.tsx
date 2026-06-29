'use client';

import { Component } from 'react';

interface Props { children: React.ReactNode; fallback?: React.ReactNode; }
interface State { hasError: boolean; error: Error | null; }

export default class ErrorBoundary extends Component<Props, State> {
  state: State = { hasError: false, error: null };

  static getDerivedStateFromError(error: Error) { return { hasError: true, error }; }

  render() {
    if (this.state.hasError) {
      if (this.props.fallback) return this.props.fallback;
      return (
        <div className="flex items-center justify-center min-h-[300px]">
          <div className="text-center max-w-md">
            <p className="text-red-400 text-sm font-semibold mb-2">Something went wrong</p>
            <p className="text-[#8492AB] text-xs mb-4">{this.state.error?.message}</p>
            <button onClick={() => this.setState({ hasError: false, error: null })}
              className="px-4 py-2 bg-gold-500/15 border border-gold-500/30 rounded-lg text-xs text-gold-400 hover:bg-gold-500/20 transition-colors">
              Try again
            </button>
          </div>
        </div>
      );
    }
    return this.props.children;
  }
}
