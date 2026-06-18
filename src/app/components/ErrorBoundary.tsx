import { Component, ErrorInfo, ReactNode } from "react";

interface Props {
  children: ReactNode;
}

interface State {
  hasError: boolean;
  error?: Error;
}

export class ErrorBoundary extends Component<Props, State> {
  state: State = { hasError: false };

  static getDerivedStateFromError(error: Error): State {
    return { hasError: true, error };
  }

  componentDidCatch(error: Error, info: ErrorInfo) {
    console.warn("ErrorBoundary caught:", error, info);
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="min-h-screen flex items-center justify-center bg-[#155079] text-white px-4">
          <div className="max-w-md w-full text-center">
            <h1 className="text-3xl mb-4 uppercase" style={{ fontFamily: "'Bebas Neue', cursive" }}>
              Something went wrong.
            </h1>
            {this.state.error && (
              <details className="mb-6 text-left bg-white/10 rounded-lg p-4">
                <summary className="cursor-pointer text-sm mb-2">Error details</summary>
                <p className="text-sm opacity-80 break-words">{this.state.error.message}</p>
              </details>
            )}
            <button
              onClick={() => window.location.reload()}
              className="px-8 py-3 bg-[#32a3a7] text-white rounded-lg hover:bg-[#2a8b8f] transition-colors uppercase tracking-wide"
              style={{ fontFamily: "'Bebas Neue', cursive", fontSize: "1.1rem" }}
            >
              Reload Page
            </button>
          </div>
        </div>
      );
    }

    return this.props.children;
  }
}
