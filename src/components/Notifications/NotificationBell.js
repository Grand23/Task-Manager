/** NotificationBell.js
 * A reusable bell icon component that displays the unread
 * notification count. It is used in the Navbar to give users
 * a quick visual indicator of pending notifications.
 */

import React from "react";
import { IconButton, Badge } from "@mui/material";
// Notification bell icon from Material UI icons
import NotificationsIcon from "@mui/icons-material/Notifications";
import { useNotifications } from "../../contexts/NotificationContext";

/**
 * NotificationBell component.
 * Shows a bell icon with a badge representing the number of unread notifications.
 *
 * @param {object} props - Component props.
 * @param {Function} props.onClick - Callback fired when the bell is clicked.
 * @returns {JSX.Element} The rendered notification bell.
 */
export default function NotificationBell({ onClick }) {
  // Get the unread count from the notifications context
  const { unreadCount } = useNotifications();

  return (
    <IconButton color="inherit" onClick={onClick} aria-label="notifications">
      {/* Badge displays the unread count */}
      <Badge badgeContent={unreadCount} color="error">
        <NotificationsIcon />
      </Badge>
    </IconButton>
  );
}
