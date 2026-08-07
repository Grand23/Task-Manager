/** App.js
 * The root component of the Task Manager application.
 * It sets up the Material UI theme, routing, and global providers
 * (Authentication and Notifications) that wrap the entire app.
 */

// Import React
import React from "react";
// Import routing components from react-router-dom
import {
  BrowserRouter as Router,
  Routes,
  Route,
  Navigate,
} from "react-router-dom";
// Import Material UI theme utilities
import {
  ThemeProvider as MuiThemeProvider,
  createTheme,
} from "@mui/material/styles";
// Import the CSS baseline for consistent styling
import CssBaseline from "@mui/material/CssBaseline";
// Import the toast notification component
import { Toaster } from "react-hot-toast";

// Import global providers
import { AuthProvider } from "./contexts/AuthContext";
import { NotificationProvider } from "./contexts/NotificationContext";
import { ThemeProvider, useTheme } from "./contexts/ThemeContext";
// Import route guard
import PrivateRoute from "./components/Auth/PrivateRoute";
// Import page components
import Navbar from "./components/Layout/Navbar";
import Login from "./components/Auth/Login";
import Register from "./components/Auth/Register";
import BoardList from "./components/Boards/BoardList";
import BoardDetail from "./components/Boards/BoardDetail";

/**
 * Builds the Material UI theme based on the current dark mode setting.
 *
 * @param {boolean} darkMode - Whether dark mode is enabled.
 * @returns {object} The Material UI theme.
 */
function buildTheme(darkMode) {
  return createTheme({
    palette: {
      mode: darkMode ? "dark" : "light",
      // Apply a custom background only in dark mode. In light mode this
      // property is left out so MUI provides its own default (setting it to
      // `undefined` makes MUI crash because GlobalStyles reads
      // `palette.background.default`).
      ...(darkMode && {
        background: {
          default: "#000000",
          paper: "#121212",
        },
      }),
      primary: {
        main: darkMode ? "#90caf9" : "#1976d2", // Brighter blue in dark mode
      },
      secondary: {
        main: darkMode ? "#f48fb1" : "#dc004e",
      },
    },
  });
}

/**
 * AppContent component.
 * Reads the theme mode from context and builds the Material UI theme.
 *
 * @returns {JSX.Element} The rendered application.
 */
function AppContent() {
  const { darkMode } = useTheme();
  const theme = buildTheme(darkMode);

  return (
    // Provide the theme to the entire app
    <MuiThemeProvider theme={theme}>
      {/* Reset default browser styles */}
      <CssBaseline />
      {/* Set up the router for client-side navigation */}
      <Router>
        {/* Provide authentication state globally */}
        <AuthProvider>
          {/* Provide notification state globally */}
          <NotificationProvider>
            <div className={`App${darkMode ? " dark-mode" : ""}`}>
              {/* Top navigation bar shown on all pages */}
              <Navbar />
              {/* Define the application routes */}
              <Routes>
                {/* Public routes */}
                <Route path="/login" element={<Login />} />
                <Route path="/register" element={<Register />} />

                {/* Protected routes */}
                <Route
                  path="/"
                  element={
                    <PrivateRoute>
                      <BoardList />
                    </PrivateRoute>
                  }
                />
                <Route
                  path="/board/:boardId"
                  element={
                    <PrivateRoute>
                      <BoardDetail />
                    </PrivateRoute>
                  }
                />

                {/* Redirect any unknown routes to the home page */}
                <Route path="*" element={<Navigate to="/" />} />
              </Routes>
            </div>
            {/* Global toast notifications */}
            <Toaster position="top-right" />
          </NotificationProvider>
        </AuthProvider>
      </Router>
    </MuiThemeProvider>
  );
}

/**
 * App component.
 * The root of the application wrapping all providers and routes.
 *
 * @returns {JSX.Element} The rendered application.
 */
function App() {
  return (
    // Provide the theme mode (light/dark) to the entire app
    <ThemeProvider>
      <AppContent />
    </ThemeProvider>
  );
}

export default App;
