import React from "react";

class ErrorBoundary extends React.Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false, message: "" };
  }

  static getDerivedStateFromError(error) {
    return {
      hasError: true,
      message: error?.message || "An unexpected error occurred.",
    };
  }

  componentDidCatch(error, info) {
    console.error("Application error:", error, info);
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="min-h-screen bg-[#f7f4ed] text-[#1c1c1c] flex flex-col items-center justify-center px-6 text-center">
          <h1 className="text-2xl font-semibold tracking-[-0.02em] mb-2">
            Something went wrong
          </h1>
          <p className="text-sm text-[#5f5f5d] max-w-md mb-6">
            {this.state.message}
          </p>
          <button
            type="button"
            onClick={() => window.location.reload()}
            className="btn-dark text-sm font-normal"
          >
            Reload Page
          </button>
        </div>
      );
    }

    return this.props.children;
  }
}

export default ErrorBoundary;
