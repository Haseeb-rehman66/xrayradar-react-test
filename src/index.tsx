import React from "react";
import ReactDOM from "react-dom/client";
import "./index.css";
import App from "./App";
import reportWebVitals from "./reportWebVitals";
import { init, ErrorBoundary } from "@xrayradar/react";

// Initialize XrayRadar with your configuration
// Try different API endpoint formats for XrayRadar
console.log("Initializing XrayRadar...");
init({
  dsn: "https://xrayradar.com/7", // Alternative API endpoint
  authToken: "RG3lqKO4QJAQFh8vokz_nw8kVbxcVG2onTlemKcaDoQ", // Your actual token
  environment: "development",
  release: "1.0.0",
});
console.log("XrayRadar initialized successfully");

const root = ReactDOM.createRoot(
  document.getElementById("root") as HTMLElement,
);
root.render(
  <React.StrictMode>
    <ErrorBoundary>
      <App />
    </ErrorBoundary>
  </React.StrictMode>,
);

// If you want to start measuring performance in your app, pass a function
// to log results (for example: reportWebVitals(console.log))
// or send to an analytics endpoint. Learn more: https://bit.ly/CRA-vitals
reportWebVitals();
