'use client';

import { Component, ReactNode } from 'react';
import { AlertTriangle, RefreshCw, Home, ArrowLeft } from 'lucide-react';
import Link from 'next/link';

interface Props {
  children: ReactNode;
  fallback?: ReactNode;
}

interface State {
  hasError: boolean;
  error: Error | null;
}

export class ErrorBoundary extends Component<Props, State> {
  constructor(props: Props) {
    super(props);
    this.state = { hasError: false, error: null };
  }

  static getDerivedStateFromError(error: Error): State {
    return { hasError: true, error };
  }

  componentDidCatch(error: Error, errorInfo: any) {
    console.error('ErrorBoundary caught:', error, errorInfo);
  }

  render() {
    if (this.state.hasError) {
      if (this.props.fallback) return this.props.fallback;

      return (
        <div className="min-h-screen bg-background flex items-center justify-center p-4">
          <div className="text-center max-w-md">
            <div className="w-20 h-20 mx-auto mb-6 rounded-2xl bg-destructive/10 flex items-center justify-center">
              <AlertTriangle className="w-10 h-10 text-destructive" />
            </div>
            <h2 className="text-2xl font-bold text-foreground mb-2 font-devanagari">काहीतरी चूक झाली!</h2>
            <p className="text-muted-foreground mb-2 font-devanagari">
              हे पान लोड करताना त्रुटी आली.
            </p>
            {this.state.error && (
              <p className="text-xs text-muted-foreground mb-6 font-mono bg-muted p-3 rounded-lg truncate">
                {this.state.error.message}
              </p>
            )}
            <div className="flex gap-3 justify-center">
              <button
                onClick={() => {
                  this.setState({ hasError: false, error: null });
                  window.location.reload();
                }}
                className="flex items-center gap-2 px-6 py-3 rounded-xl bg-primary text-primary-foreground font-medium hover:bg-primary/90 transition-colors font-devanagari"
              >
                <RefreshCw className="w-4 h-4" />
                पुन्हा प्रयत्न करा
              </button>
              <Link
                href="/"
                className="flex items-center gap-2 px-6 py-3 rounded-xl border border-border hover:bg-muted transition-colors font-devanagari"
              >
                <Home className="w-4 h-4" />
                मुख्य पान
              </Link>
            </div>
          </div>
        </div>
      );
    }

    return this.props.children;
  }
}

export function ErrorFallback({ error, reset }: { error?: Error; reset?: () => void }) {
  return (
    <div className="flex flex-col items-center justify-center p-8 text-center">
      <div className="w-16 h-16 mb-4 rounded-2xl bg-destructive/10 flex items-center justify-center">
        <AlertTriangle className="w-8 h-8 text-destructive" />
      </div>
      <p className="text-lg font-semibold text-foreground mb-1 font-devanagari">काहीतरी चूक झाली</p>
      <p className="text-sm text-muted-foreground mb-4 font-devanagari">हा विभाग लोड करता आला नाही</p>
      {error && <p className="text-xs text-muted-foreground mb-4 max-w-md truncate">{error.message}</p>}
      {reset && (
        <button
          onClick={reset}
          className="flex items-center gap-2 px-4 py-2 rounded-lg bg-primary text-primary-foreground text-sm font-medium hover:bg-primary/90 transition-colors font-devanagari"
        >
          <RefreshCw className="w-4 h-4" />
          पुन्हा प्रयत्न करा
        </button>
      )}
    </div>
  );
}
