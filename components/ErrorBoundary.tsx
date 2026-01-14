import React, { Component, ErrorInfo, ReactNode } from 'react';

interface Props {
  children?: ReactNode;
}

interface State {
  hasError: boolean;
  error: Error | null;
}

export class ErrorBoundary extends Component<Props, State> {
  public state: State = {
    hasError: false,
    error: null
  };

  public static getDerivedStateFromError(error: Error): State {
    return { hasError: true, error };
  }

  public componentDidCatch(error: Error, errorInfo: ErrorInfo) {
    console.error('Uncaught error:', error, errorInfo);
  }

  public render() {
    if (this.state.hasError) {
      return (
        <div className="flex flex-col items-center justify-center h-screen bg-red-50 text-red-900 p-8 text-center font-sans">
            <h1 className="text-3xl font-bold mb-4">Something went wrong.</h1>
            <p className="mb-4 text-gray-600">The application encountered an unexpected error.</p>
            <div className="bg-white p-6 rounded-xl border border-red-200 text-left text-sm overflow-auto max-w-2xl shadow-sm w-full">
                <p className="font-mono text-red-600 break-words">{this.state.error?.message}</p>
            </div>
            <button 
                className="mt-8 px-8 py-3 bg-red-600 text-white rounded-xl hover:bg-red-700 font-bold shadow-lg transition-transform active:scale-95"
                onClick={() => window.location.reload()}
            >
                Reload Application
            </button>
        </div>
      );
    }

    return this.props.children;
  }
}