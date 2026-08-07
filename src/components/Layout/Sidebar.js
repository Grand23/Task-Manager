/** Sidebar.js
 * A navigation sidebar component that displays the main navigation
 * options for the application. It provides quick links to the
 * dashboard (board list) and appears alongside the main content area.
 */

import React from "react";
import { useNavigate } from "react-router-dom";
import {
  Box,
  List,
  ListItem,
  ListItemButton,
  ListItemIcon,
  ListItemText,
  Typography,
  Divider,
} from "@mui/material";
// Icons for the navigation items
import {
  Dashboard as DashboardIcon,
  Logout as LogoutIcon,
} from "@mui/icons-material";
import { useAuth } from "../../contexts/AuthContext";

/**
 * Sidebar component.
 * Displays navigation links and a logout button.
 *
 * @param {object} props - Component props.
 * @param {boolean} props.open - Determines whether the sidebar is visible.
 * @param {Function} props.onClose - Callback to close the sidebar (e.g. on mobile).
 * @returns {JSX.Element} The rendered sidebar.
 */
export default function Sidebar({ open, onClose }) {
  const navigate = useNavigate();
  const { logout, currentUser } = useAuth();

  /**
   * Handles navigation to the dashboard (board list).
   */
  function handleNavigateHome() {
    navigate("/");
    // Close the sidebar after navigating (useful on mobile)
    if (onClose) onClose();
  }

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
    <Box
      sx={{
        width: 240,
        backgroundColor: "background.paper",
        borderRight: "1px solid",
        borderColor: "divider",
        height: "100%",
      }}
    >
      {/* Sidebar header showing the app name */}
      <Box sx={{ p: 2 }}>
        <Typography variant="h6" fontWeight="bold">
          Task Manager
        </Typography>
        {currentUser && (
          <Typography variant="body2" color="textSecondary">
            {currentUser.email}
          </Typography>
        )}
      </Box>

      <Divider />

      {/* Navigation list */}
      <List>
        <ListItem disablePadding>
          <ListItemButton onClick={handleNavigateHome}>
            <ListItemIcon>
              <DashboardIcon />
            </ListItemIcon>
            <ListItemText primary="My Boards" />
          </ListItemButton>
        </ListItem>

        <ListItem disablePadding>
          <ListItemButton onClick={handleLogout}>
            <ListItemIcon>
              <LogoutIcon />
            </ListItemIcon>
            <ListItemText primary="Logout" />
          </ListItemButton>
        </ListItem>
      </List>
    </Box>
  );
}
