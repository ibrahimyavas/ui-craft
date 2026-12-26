import * as React from "react";
import { WarningCircle } from "@phosphor-icons/react";

/** Keeps one broken preview from taking the whole page down. */
export class ErrorBoundary extends React.Component<
  { children: React.ReactNode; label?: string; resetKey?: unknown; onError?: (error: Error) => void },
  { error: Error | null }
> {
  state = { error: null as Error | null };

  static getDerivedStateFromError(error: Error) {
    return { error };
  }

  componentDidCatch(error: Error) {
    this.props.onError?.(error);
  }

  componentDidUpdate(prev: { resetKey?: unknown }) {
    if (prev.resetKey !== this.props.resetKey && this.state.error) this.setState({ error: null });
  }

  render() {
    if (!this.state.error) return this.props.children;
    return (
      <div role="alert" className="flex items-start gap-3 rounded-lg bg-tint-red p-4 text-sm text-ink-red">
        <WarningCircle weight="fill" className="mt-0.5 size-4 shrink-0" />
        <div className="min-w-0">
          <p className="font-medium">{this.props.label ?? "This preview"} threw an error</p>
          <p className="mt-1 break-words font-mono text-xs opacity-80">{this.state.error.message}</p>
        </div>
      </div>
    );
  }
}
