import { Component, type ErrorInfo, type ReactNode } from "react";

interface ErrorBoundaryProps {
  children: ReactNode;
  title?: string;
  description?: string;
  onReset?: () => void;
}

interface ErrorBoundaryState {
  hasError: boolean;
  isChunkError: boolean;
}

function isDynamicImportError(error: unknown): boolean {
  if (!(error instanceof Error)) return false;
  const message = `${error.name}: ${error.message}`;
  return (
    message.includes("Failed to fetch dynamically imported module") ||
    message.includes("Importing a module script failed") ||
    message.includes("ChunkLoadError") ||
    message.includes("Loading chunk")
  );
}

export class ErrorBoundary extends Component<
  ErrorBoundaryProps,
  ErrorBoundaryState
> {
  state: ErrorBoundaryState = { hasError: false, isChunkError: false };

  static getDerivedStateFromError(error: unknown): ErrorBoundaryState {
    return { hasError: true, isChunkError: isDynamicImportError(error) };
  }

  componentDidCatch(error: Error, info: ErrorInfo): void {
    console.error("Workspace render error:", error, info.componentStack);
  }

  private handleReset = () => {
    if (this.state.isChunkError && typeof window !== "undefined") {
      window.location.reload();
      return;
    }
    this.setState({ hasError: false, isChunkError: false });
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
