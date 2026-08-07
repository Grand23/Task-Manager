/** PrivateRoute.js
 * A route guard component that protects routes from being accessed
 * by unauthenticated users. If the user is not logged in, they are
 * redirected to the login page.
 */

// Import React for JSX
import React from "react";
// Import Navigate for redirecting unauthenticated users
import { Navigate } from "react-router-dom";
// Import the auth hook
import { useAuth } from "../../contexts/AuthContext";
// Import Material UI components for the loading spinner
import { Box, CircularProgress } from "@mui/material";

/**
 * PrivateRoute component.
 * Wraps protected content and ensures the user is authenticated.
 *
 * @param {object} props - Component props.
 * @param {React.ReactNode} props.children - The protected content.
 * @returns {JSX.Element} Either the children, a spinner, or a redirect.
 */
export default function PrivateRoute({ children }) {
  // Get the current user from the auth context
  const { currentUser } = useAuth();

  // If the user is undefined, the auth state is still loading
  if (currentUser === undefined) {
    return (
      <Box sx={{ display: "flex", justifyContent: "center", mt: 4 }}>
        <CircularProgress />
      </Box>
    );
  }

  // If logged in, render the children; otherwise redirect to login
  return currentUser ? children : <Navigate to="/login" />;
}
