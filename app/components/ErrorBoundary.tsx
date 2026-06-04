"use client";

import { Component, ReactNode } from "react";

interface Props {
  children: ReactNode;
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

  componentDidCatch(error: Error) {
    console.error("ErrorBoundary caught:", error);
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="col-span-full p-6 bg-red-950/20 border border-red-500/50 rounded-xl flex flex-col items-center justify-center text-center h-[200px]">
          <h3 className="text-red-400 font-semibold text-lg mb-2">
            Error Loading Content
          </h3>
          <p className="text-slate-400 text-sm">
            {this.state.error?.message ||
              "Please refresh the page and try again."}
          </p>
        </div>
      );
    }

    return this.props.children;
  }
}
