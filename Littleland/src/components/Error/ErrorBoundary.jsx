import React from "react";
import LottieError from "./LottieError";

class ErrorBoundary extends React.Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError() {
    return { hasError: true };
  }

  componentDidCatch(error, info) {
    // eslint-disable-next-line no-console
    console.error("ErrorBoundary caught:", error, info);
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="min-h-[60vh] flex items-center justify-center">
          <LottieError title="Something went wrong" description="Please refresh the page or try again later." />
        </div>
      );
    }
    return this.props.children;
  }
}

export default ErrorBoundary;


