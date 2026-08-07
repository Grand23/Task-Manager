/** index.js
 * Entry point for the React application.
 * This file is responsible for mounting the root React component (App)
 * into the DOM and attaching it to the HTML element with id="root".
 */

import React from "react";
// ReactDOM renders React components into the browser DOM
import ReactDOM from "react-dom/client";

// Import the main App component that contains all routes and providers
import App from "./App";

// Import global CSS styles
import "./App.css";

/**
 * Create the React root using the modern createRoot API (React 18+).
 * This replaces the older ReactDOM.render method.
 */
const root = ReactDOM.createRoot(document.getElementById("root"));

/**
 * Render the App component inside React.StrictMode.
 * StrictMode helps highlight potential problems in the application
 * by running certain checks and warnings in development.
 */
root.render(
  <React.StrictMode>
    <App />
  </React.StrictMode>,
);
