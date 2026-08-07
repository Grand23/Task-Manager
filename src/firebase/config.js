/** config.js
 * Firebase configuration and initialization file.
 * This module initializes the Firebase app and exports
 * references to the Firebase services (Auth, Firestore, Storage)
 * used throughout the application.
 */

// Import Firebase core and service modules
import { initializeApp } from "firebase/app";
import { getAnalytics, isSupported } from "firebase/analytics";
import { getAuth, GoogleAuthProvider } from "firebase/auth";
import { getFirestore } from "firebase/firestore";
import { getStorage } from "firebase/storage";

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyCPWgLPPGZKp0bzahH__Odz-H-zynF0NPc",
  authDomain: "task-manager-app-d6ab4.firebaseapp.com",
  projectId: "task-manager-app-d6ab4",
  storageBucket: "task-manager-app-d6ab4.firebasestorage.app",
  messagingSenderId: "78802380819",
  appId: "1:78802380819:web:d3412e5acb1a84620837e6",
  measurementId: "G-P0GYENQZGE",
};

// Initialize the Firebase app with the provided configuration
const app = initializeApp(firebaseConfig);

// Initialize Firebase Analytics (for usage tracking) only if supported.
// Calling getAnalytics() in an unsupported environment throws, which would
// crash the bundle at module-load time and result in a blank screen.
let analytics = null;
isSupported()
  .then((supported) => {
    if (supported) {
      analytics = getAnalytics(app);
    }
  })
  .catch((error) => {
    // Analytics is non-critical; log and continue without it.
    console.warn("Firebase Analytics is not supported:", error);
  });

// Initialize and export the authentication service
export const auth = getAuth(app);

// Initialize and export the Firestore (database) service
export const db = getFirestore(app);

// Initialize and export the Firebase Storage service
export const storage = getStorage(app);

// Create and export a Google auth provider for social login
export const googleProvider = new GoogleAuthProvider();

// Export the initialized Firebase app as the default export
export default app;
