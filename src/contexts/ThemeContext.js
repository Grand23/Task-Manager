/** ThemeContext.js
 * Provides a light/dark theme toggle for the entire application.
 * The user's preference is persisted to localStorage so it survives
 * page reloads.
 */

// Import React hooks
import React, { createContext, useContext, useState, useEffect } from "react";

/**
 * Create the ThemeContext with a default value.
 * The context exposes the current mode and a toggle function.
 */
const ThemeContext = createContext();

/**
 * ThemeProvider component.
 * Wraps the app and supplies the current theme mode and a toggle
 * function to all child components.
 *
 * @param {object} props - Component props.
 * @param {React.ReactNode} props.children - The child components.
 * @returns {JSX.Element} The provider wrapper.
 */
export function ThemeProvider({ children }) {
  // Initialize dark mode from localStorage, defaulting to false (light mode)
  const [darkMode, setDarkMode] = useState(() => {
    const saved = localStorage.getItem("darkMode");
    if (saved === null) return false;
    return saved === "true";
  });

  // Apply/remove the dark-mode class on the body element so the
  // entire browser window (and any modals/overlays) becomes black.
  useEffect(() => {
    if (darkMode) {
      document.body.classList.add("dark-mode");
    } else {
      document.body.classList.remove("dark-mode");
    }
  }, [darkMode]);

  /**
   * Toggles the theme between light and dark mode.
   */
  function toggleTheme() {
    setDarkMode((prev) => {
      const next = !prev;
      localStorage.setItem("darkMode", String(next));
      return next;
    });
  }

  return (
    <ThemeContext.Provider value={{ darkMode, toggleTheme }}>
      {children}
    </ThemeContext.Provider>
  );
}

/**
 * Custom hook to access the theme context.
 * Throws if used outside of a ThemeProvider.
 *
 * @returns {object} The theme context value.
 */
export function useTheme() {
  const context = useContext(ThemeContext);
  if (!context) {
    throw new Error("useTheme must be used within a ThemeProvider");
  }
  return context;
}
