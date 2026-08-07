/** helpers.js
 * A collection of reusable utility functions used across the application.
 * These helpers keep the code DRY (Don't Repeat Yourself) and centralize
 * common formatting and validation logic.
 */

/**
 * Converts a Firestore timestamp (or a Date object) into a readable
 * date string formatted as DD/MM/YYYY.
 *
 * @param {object} timestamp - The Firestore timestamp or Date object.
 * @returns {string} A formatted date string, or empty string if invalid.
 */
export function formatDate(timestamp) {
  // If no timestamp provided, return an empty string
  if (!timestamp) return "";

  try {
    // Firestore timestamps have a toDate() method; convert it to a Date.
    const date = timestamp.toDate ? timestamp.toDate() : new Date(timestamp);
    return date.toLocaleDateString("en-GB"); // e.g. 25/12/2024
  } catch (error) {
    // Return empty string if the timestamp could not be parsed
    console.error("Error formatting date:", error);
    return "";
  }
}

/**
 * Validates an email address using a simple regular expression.
 *
 * @param {string} email - The email address to validate.
 * @returns {boolean} True if the email is valid, false otherwise.
 */
export function isValidEmail(email) {
  // Basic email regex pattern
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return emailRegex.test(email);
}

/**
 * Generates a unique identifier string.
 * Useful for creating unique keys for lists or mock data.
 *
 * @returns {string} A unique ID string.
 */
export function generateId() {
  // Combines the current timestamp with a random number,
  // then converts to a base-36 string for a compact unique ID.
  return Date.now().toString(36) + Math.random().toString(36).substr(2, 9);
}

/**
 * Checks if a given date (as a Date or Firestore timestamp) has passed.
 *
 * @param {object} date - The date to check (Date or Firestore timestamp).
 * @returns {boolean} True if the date is in the past.
 */
export function isOverdue(date) {
  // If no date provided, it cannot be overdue
  if (!date) return false;

  // Convert to a Date object if needed
  const dateObj = date.toDate ? date.toDate() : new Date(date);
  return dateObj < new Date();
}

/**
 * Truncates a string to a specified maximum length and appends an ellipsis.
 *
 * @param {string} str - The string to truncate.
 * @param {number} maxLength - The maximum number of characters to keep.
 * @returns {string} The truncated string.
 */
export function truncate(str, maxLength = 50) {
  // Return as-is if string is shorter than the max length
  if (!str || str.length <= maxLength) return str;
  return str.substring(0, maxLength) + "...";
}
