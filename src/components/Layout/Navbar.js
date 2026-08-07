/** Navbar.js
 * The top navigation bar for the application. It displays the app
 * name, the current user's email, a notification bell, and a logout
 * button. It also toggles the notification dropdown list.
 */

// Import React
import React from "react";
// Import navigation hook
import { useNavigate } from "react-router-dom";
// Import Material UI components
import {
  AppBar,
  Toolbar,
  Typography,
  Button,
  IconButton,
  Badge,
  Box,
} from "@mui/material";
// Import icons
import {
  Notifications as NotificationsIcon,
  Dashboard as DashboardIcon,
  Brightness4 as DarkModeIcon,
  Brightness7 as LightModeIcon,
} from "@mui/icons-material";
// Import the auth hook
import { useAuth } from "../../contexts/AuthContext";
// Import the notifications hook
import { useNotifications } from "../../contexts/NotificationContext";
// Import the theme hook
import { useTheme } from "../../contexts/ThemeContext";
// Import the notification list dropdown
import NotificationList from "../Notifications/NotificationList";

/**
 * Navbar component.
 *
 * @returns {JSX.Element} The top navigation bar.
 */
export default function Navbar() {
  // Get the current user and logout function from the auth context
  const { currentUser, logout } = useAuth();
  // Get the unread notification count
  const { unreadCount } = useNotifications();
  // Get the theme mode and toggle function
  const { darkMode, toggleTheme } = useTheme();
  // Hook for programmatic navigation
  const navigate = useNavigate();

  // State to toggle the notifications dropdown
  const [notificationsOpen, setNotificationsOpen] = React.useState(false);

  /**
   * Handles user logout and redirects to the login page.
   */
  async function handleLogout() {
    try {
      await logout();
      navigate("/login");
    } catch (error) {
      console.error("Failed to logout:", error);
    }
  }

  return (
    <AppBar position="static">
      <Toolbar>
        {/* App logo icon */}
        <DashboardIcon sx={{ mr: 2 }} />
        {/* App title */}
        <Typography variant="h6" component="div" sx={{ flexGrow: 1 }}>
          Task Manager
        </Typography>

        {/* Theme toggle button (visible on all pages) */}
        <IconButton
          color="inherit"
          onClick={toggleTheme}
          aria-label="toggle theme"
        >
          {darkMode ? <LightModeIcon /> : <DarkModeIcon />}
        </IconButton>

        {/* Show user actions only when logged in */}
        {currentUser && (
          <Box sx={{ display: "flex", alignItems: "center", gap: 2 }}>
            {/* Display the current user's email */}
            <Typography variant="body2">{currentUser.email}</Typography>

            {/* Notification bell that toggles the dropdown */}
            <IconButton
              color="inherit"
              onClick={() => setNotificationsOpen(!notificationsOpen)}
            >
              <Badge badgeContent={unreadCount} color="error">
                <NotificationsIcon />
              </Badge>
            </IconButton>

            {/* Logout button */}
            <Button color="inherit" onClick={handleLogout}>
              Logout
            </Button>
          </Box>
        )}
      </Toolbar>

      {/* Show the notification dropdown when open */}
      {notificationsOpen && <NotificationList />}
    </AppBar>
  );
}
