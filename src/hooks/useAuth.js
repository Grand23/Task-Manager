/** useAuth.js
 * A custom React hook that provides an easy way to access the
 * authentication context. It wraps the useAuth hook exported from
 * the AuthContext, allowing components to consume authentication
 * state cleanly.
 */

import { useAuth } from "../contexts/AuthContext";

/**
 * Hook that returns the authentication context value.
 * This gives access to the current user and auth methods
 * (login, signup, loginWithGoogle, logout).
 *
 * @returns {object} The authentication context object.
 */
export default function useAuth() {
  // Delegate to the context's useAuth hook
  return useAuth();
}
