/** NotificationList.js
 * A dropdown panel that displays the current user's notifications.
 * It shows each notification with an appropriate icon, message,
 * and relative timestamp. Users can mark notifications as read.
 */

// Import React
import React from "react";
// Import Material UI components
import {
  Paper,
  List,
  ListItem,
  ListItemText,
  ListItemIcon,
  IconButton,
  Typography,
  Box,
  Divider,
  Badge,
} from "@mui/material";
// Import icons
import {
  Notifications as NotificationsIcon,
  CheckCircle as ReadIcon,
  Assignment as AssignmentIcon,
  SwapHoriz as SwapHorizIcon,
} from "@mui/icons-material";
// Import the notifications hook
import { useNotifications } from "../../contexts/NotificationContext";
// Import date formatting utility
import { formatDistanceToNow } from "date-fns";

/**
 * NotificationList component.
 * Displays the list of notifications in a dropdown.
 *
 * @returns {JSX.Element} The notification list panel.
 */
export default function NotificationList() {
  // Get notification state and actions from the context
  const { notifications, markAsRead, markAllAsRead } = useNotifications();

  /**
   * Returns the appropriate icon for a notification type.
   *
   * @param {string} type - The notification type.
   * @returns {JSX.Element} The corresponding icon.
   */
  function getNotificationIcon(type) {
    switch (type) {
      case "card_assigned":
        return <AssignmentIcon />;
      case "card_moved":
        return <SwapHorizIcon />;
      default:
        return <NotificationsIcon />;
    }
  }

  // Show an empty state if there are no notifications
  if (notifications.length === 0) {
    return (
      <Paper
        sx={{
          position: "absolute",
          top: 64,
          right: 0,
          width: 350,
          zIndex: 1000,
        }}
      >
        <Box sx={{ p: 2, textAlign: "center" }}>
          <Typography color="textSecondary">No notifications</Typography>
        </Box>
      </Paper>
    );
  }

  return (
    <Paper
      sx={{
        position: "absolute",
        top: 64,
        right: 0,
        width: 350,
        maxHeight: 400,
        overflow: "auto",
        zIndex: 1000,
      }}
    >
      {/* Header with title and mark-all-as-read button */}
      <Box
        sx={{
          p: 2,
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
        }}
      >
        <Typography variant="h6">Notifications</Typography>
        <IconButton size="small" onClick={markAllAsRead}>
          <Badge color="primary">
            <ReadIcon />
          </Badge>
        </IconButton>
      </Box>
      <Divider />

      {/* List of notifications */}
      <List>
        {notifications.map((notification) => (
          <ListItem
            key={notification.id}
            sx={{
              bgcolor: notification.read ? "transparent" : "action.hover",
              cursor: "pointer",
            }}
            onClick={() => markAsRead(notification.id)}
          >
            <ListItemIcon>
              {getNotificationIcon(notification.type)}
            </ListItemIcon>
            <ListItemText
              primary={notification.message}
              secondary={
                notification.timestamp &&
                formatDistanceToNow(notification.timestamp.toDate(), {
                  addSuffix: true,
                })
              }
            />
          </ListItem>
        ))}
      </List>
    </Paper>
  );
}
