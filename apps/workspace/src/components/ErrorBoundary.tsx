import { Component, type ErrorInfo, type ReactNode } from "react";

interface ErrorBoundaryProps {
  children: ReactNode;
  title?: string;
  description?: string;
  onReset?: () => void;
}

interface ErrorBoundaryState {
  hasError: boolean;
}

export class ErrorBoundary extends Component<
  ErrorBoundaryProps,
  ErrorBoundaryState
> {
  state: ErrorBoundaryState = { hasError: false };

  static getDerivedStateFromError(): ErrorBoundaryState {
    return { hasError: true };
  }

  componentDidCatch(error: Error, info: ErrorInfo): void {
    console.error("Workspace render error:", error, info.componentStack);
  }

  private handleReset = () => {
    this.setState({ hasError: false });
    this.props.onReset?.();
  };

  render(): ReactNode {
    if (this.state.hasError) {
      return (
        <div
          role="alert"
          className="mx-auto my-8 max-w-md rounded-2xl border border-red-200 bg-white p-6 text-center shadow-sm"
        >
          <h2 className="text-base font-semibold text-zinc-900">
            {this.props.title ?? "Terjadi kesalahan pada halaman ini"}
          </h2>
          <p className="mt-1 text-sm text-zinc-600">
            {this.props.description ??
              "Muat ulang bagian ini untuk melanjutkan."}
          </p>
          <button
            type="button"
            onClick={this.handleReset}
            className="mt-4 rounded-full bg-zinc-900 px-4 py-2 text-xs font-medium text-white hover:bg-zinc-800"
          >
            Coba lagi
          </button>
        </div>
      );
    }

    return this.props.children;
  }
}
