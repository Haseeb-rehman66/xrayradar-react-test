import React, { useState, useEffect } from "react";
import { captureException, captureMessage } from "@xrayradar/react";
import "./App.css";

// Component that triggers a TypeError
function TypeErrorComponent() {
  const [data, setData] = useState<any>(null);

  const triggerTypeError = () => {
    // This will cause a TypeError: Cannot read properties of null
    try {
      const result = data.someProperty.method();
      console.log(result);
    } catch (error) {
      console.error("TypeError caught:", error);
      captureException(error as Error);
      throw error;
    }
  };

  return (
    <div className="error-component">
      <h3>TypeError Test</h3>
      <p>Click this button to trigger a TypeError (null property access)</p>
      <button onClick={triggerTypeError} className="error-button">
        Trigger TypeError
      </button>
    </div>
  );
}

// Component that triggers a ReferenceError
function ReferenceErrorComponent() {
  const triggerReferenceError = () => {
    // This will cause a ReferenceError: undefinedVariable is not defined
    try {
      // @ts-ignore - Intentionally causing ReferenceError for testing
      console.log(undefinedVariable.someMethod());
    } catch (error) {
      console.error("ReferenceError caught:", error);
      captureException(error as Error);
    }
  };

  return (
    <div className="error-component">
      <h3>ReferenceError Test</h3>
      <p>Click this button to trigger a ReferenceError (undefined variable)</p>
      <button onClick={triggerReferenceError} className="error-button">
        Trigger ReferenceError
      </button>
    </div>
  );
}

// Component that triggers an async error
function AsyncErrorComponent() {
  const triggerAsyncError = async () => {
    try {
      // Simulate an async operation that fails
      await new Promise((resolve, reject) => {
        setTimeout(() => {
          reject(new Error("Async operation failed!"));
        }, 100);
      });
    } catch (error) {
      // Re-throw to trigger error boundary
      throw error;
    }
  };

  return (
    <div className="error-component">
      <h3>Async Error Test</h3>
      <p>Click this button to trigger an async error</p>
      <button onClick={triggerAsyncError} className="error-button">
        Trigger Async Error
      </button>
    </div>
  );
}

// Component that triggers a RangeError
function RangeErrorComponent() {
  const triggerRangeError = () => {
    // This will cause a RangeError: Maximum call stack size exceeded
    const recursiveFunction = () => {
      recursiveFunction();
    };
    recursiveFunction();
  };

  return (
    <div className="error-component">
      <h3>RangeError Test</h3>
      <p>Click this button to trigger a RangeError (stack overflow)</p>
      <button onClick={triggerRangeError} className="error-button">
        Trigger RangeError
      </button>
    </div>
  );
}

// Custom error boundary component
class ErrorBoundary extends React.Component<
  { children: React.ReactNode },
  { hasError: boolean; error: Error | null }
> {
  constructor(props: { children: React.ReactNode }) {
    super(props);
    this.state = { hasError: false, error: null };
  }

  static getDerivedStateFromError(error: Error) {
    return { hasError: true, error };
  }

  componentDidCatch(error: Error, errorInfo: React.ErrorInfo) {
    console.error("Error caught by boundary:", error, errorInfo);
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="error-fallback">
          <h2>Something went wrong!</h2>
          <p>Error: {this.state.error?.message}</p>
          <button
            onClick={() => this.setState({ hasError: false, error: null })}
          >
            Try Again
          </button>
        </div>
      );
    }

    return this.props.children;
  }
}

function App() {
  const triggerManualError = () => {
    // Manually capture an error
    try {
      throw new Error("Manual test error from XrayRadar");
    } catch (error) {
      console.log("Attempting to capture exception:", error);
      captureException(error as Error);
      console.log("Exception captured and sent to XrayRadar");
    }
  };

  const triggerManualMessage = () => {
    // Manually capture a message
    console.log("Attempting to capture message");
    captureMessage("This is a test message", { level: "info" });
    console.log("Message captured and sent to XrayRadar");
  };

  useEffect(() => {
    // Log a message when component mounts
    console.log("App component mounted - sending message to XrayRadar");
    captureMessage("App component mounted successfully", { level: "info" });
  }, []);

  return (
    <div className="App">
      <header className="App-header">
        <h1>XrayRadar Error Testing</h1>
        <p>Test different types of errors that will be logged to XrayRadar</p>

        <div className="error-tests">
          <ErrorBoundary>
            <TypeErrorComponent />
            <ReferenceErrorComponent />
            <AsyncErrorComponent />
            <RangeErrorComponent />
          </ErrorBoundary>

          <div className="manual-tests">
            <h3>Manual Error Tests</h3>
            <button onClick={triggerManualError} className="error-button">
              Capture Manual Error
            </button>
            <button onClick={triggerManualMessage} className="error-button">
              Capture Manual Message
            </button>
          </div>
        </div>

        <div className="instructions">
          <h3>Instructions:</h3>
          <ol>
            <li>
              Replace 'YOUR_XRAYRADAR_TOKEN' in src/index.tsx with your actual
              token
            </li>
            <li>Start the app with: npm start</li>
            <li>
              Click the buttons above to trigger different types of errors
            </li>
            <li>
              Check your XrayRadar dashboard at https://xrayradar.com/dashboard
            </li>
            <li>You should see the errors appearing in your dashboard</li>
          </ol>
        </div>
      </header>
    </div>
  );
}

export default App;
