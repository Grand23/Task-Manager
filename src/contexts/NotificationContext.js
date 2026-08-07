/** NotificationContext.js
 * Provides a global context for managing user notifications.
 * It listens to real-time Firestore updates for the current user's
 * notifications, and exposes functions to create, mark as read,
 * and mark all notifications as read.
 */

// Import React hooks and context utilities
import React, { createContext, useState, useContext, useEffect } from "react";
// Import Firestore functions for real-time data handling
import {
  collection,
  query,
  where,
  onSnapshot,
  addDoc,
  updateDoc,
  doc,
  serverTimestamp,
} from "firebase/firestore";
import { db } from "../firebase/config";
// Import the auth hook to access the current user
import { useAuth } from "./AuthContext";

// Create the Notification context
const NotificationContext = createContext();

/**
 * Hook to consume the NotificationContext within components.
 */
export function useNotifications() {
  return useContext(NotificationContext);
}

/**
 * NotificationProvider component.
 * Wraps the app and provides notification state and actions.
 *
 * @param {object} props - Component props.
 * @param {React.ReactNode} props.children - Child components.
 * @returns {JSX.Element} The provider component.
 */
export function NotificationProvider({ children }) {
  // State for the list of notifications
  const [notifications, setNotifications] = useState([]);
  // State for the count of unread notifications
  const [unreadCount, setUnreadCount] = useState(0);
  // Get the current authenticated user
  const { currentUser } = useAuth();

  // Listen for notifications in real-time
  useEffect(() => {
    // If no user is logged in, reset the notification state
    if (!currentUser) {
      setNotifications([]);
      setUnreadCount(0);
      return;
    }

    // Build a query to get notifications for the current user
    const q = query(
      collection(db, "notifications"),
      where("userId", "==", currentUser.uid),
    );

    // Subscribe to real-time updates from Firestore
    const unsubscribe = onSnapshot(q, (snapshot) => {
      const notificationsData = [];
      snapshot.forEach((doc) => {
        notificationsData.push({ id: doc.id, ...doc.data() });
      });

      // Sort notifications by timestamp in descending order (newest first)
      notificationsData.sort(
        (a, b) => b.timestamp?.toDate() - a.timestamp?.toDate(),
      );

      // Update state with the fetched notifications
      setNotifications(notificationsData);
      // Count unread notifications
      setUnreadCount(notificationsData.filter((n) => !n.read).length);
    });

    // Cleanup: unsubscribe when the user changes or the component unmounts
    return () => unsubscribe();
  }, [currentUser]);

  /**
   * Creates a new notification in Firestore.
   *
   * @param {object} data - The notification data (userId, type, message, etc.).
   */
  async function createNotification(data) {
    try {
      await addDoc(collection(db, "notifications"), {
        ...data,
        read: false,
        timestamp: serverTimestamp(),
      });
    } catch (error) {
      console.error("Error creating notification:", error);
    }
  }

  /**
   * Marks a single notification as read.
   *
   * @param {string} notificationId - The ID of the notification to mark as read.
   */
  async function markAsRead(notificationId) {
    try {
      const notificationRef = doc(db, "notifications", notificationId);
      await updateDoc(notificationRef, { read: true });
    } catch (error) {
      console.error("Error marking notification as read:", error);
    }
  }

  /**
   * Marks all unread notifications as read.
   */
  async function markAllAsRead() {
    // Iterate through unread notifications and mark each as read
    notifications
      .filter((n) => !n.read)
      .forEach(async (notification) => {
        await markAsRead(notification.id);
      });
  }

  // Value object exposed to consumers of the context
  const value = {
    notifications,
    unreadCount,
    createNotification,
    markAsRead,
    markAllAsRead,
  };

  return (
    <NotificationContext.Provider value={value}>
      {children}
    </NotificationContext.Provider>
  );
}
