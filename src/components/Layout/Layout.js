/** Layout.js
 * A layout wrapper component that combines the Navbar and Sidebar
 * with the main content area. This provides a consistent structure
 * across protected pages of the application.
 */

import React from "react";
import { Box } from "@mui/material";
// Import the Navbar and Sidebar components
import Navbar from "./Navbar";
import Sidebar from "./Sidebar";

/**
 * Layout component.
 * Wraps child content with a Navbar on top and a Sidebar on the left.
 *
 * @param {object} props - Component props.
 * @param {React.ReactNode} props.children - The main content to render.
 * @returns {JSX.Element} The rendered layout.
 */
export default function Layout({ children }) {
  return (
    <Box sx={{ display: "flex", flexDirection: "column", minHeight: "100vh" }}>
      {/* Top navigation bar */}
      <Navbar />

      {/* Flex container for sidebar and main content */}
      <Box sx={{ display: "flex", flexGrow: 1 }}>
        {/* Left sidebar navigation */}
        <Sidebar />

        {/* Main content area */}
        <Box sx={{ flexGrow: 1, p: 0 }}>{children}</Box>
      </Box>
    </Box>
  );
}
