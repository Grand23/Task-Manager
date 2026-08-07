/** Register.js
 * Registration page component with an animated, stylish design.
 * Allows new users to create an account with a display name,
 * email, and password. On success, they are logged in and
 * redirected to the dashboard.
 */

// Import React hooks for state management
import React, { useState } from "react";
// Import navigation utilities
import { useNavigate, Link } from "react-router-dom";
// Import Material UI components for the registration form
import {
  Paper,
  TextField,
  Button,
  Typography,
  Box,
  Alert,
  InputAdornment,
} from "@mui/material";
// Import icons for the registration form
import {
  Email as EmailIcon,
  Password as PasswordIcon,
  Person as PersonIcon,
  CheckCircle as CheckIcon,
} from "@mui/icons-material";
// Import the authentication hook
import { useAuth } from "../../contexts/AuthContext";
// Import toast for user feedback
import toast from "react-hot-toast";

/**
 * Register component.
 *
 * @returns {JSX.Element} The registration page.
 */
export default function Register() {
  // State for form fields
  const [displayName, setDisplayName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [passwordConfirm, setPasswordConfirm] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  // Get the signup function from the auth context
  const { signup } = useAuth();
  // Hook for programmatic navigation
  const navigate = useNavigate();

  /**
   * Handles the form submission to create a new account.
   *
   * @param {Event} e - The form submit event.
   */
  async function handleSubmit(e) {
    e.preventDefault();

    // Validate that both passwords match
    if (password !== passwordConfirm) {
      return setError("Passwords do not match");
    }

    try {
      setError("");
      setLoading(true);
      // Create the account with the provided details
      await signup(email, password, displayName);
      toast.success("Account created successfully!");
      navigate("/");
    } catch (error) {
      setError("Failed to create account: " + error.message);
      toast.error("Failed to create account");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="auth-page">
      {/* Floating decorative shapes */}
      <div className="auth-blob auth-blob-1" />
      <div className="auth-blob auth-blob-2" />
      <div className="auth-blob auth-blob-3" />

      <Paper className="auth-card" elevation={3}>
        {/* Brand / logo header */}
        <Box className="auth-brand">
          <CheckIcon className="auth-brand-icon" />
        </Box>
        <Typography variant="h4" align="center" gutterBottom>
          Task Manager
        </Typography>
        <Typography
          variant="h6"
          align="center"
          color="textSecondary"
          gutterBottom
        >
          Create Account
        </Typography>

        {/* Display any registration errors */}
        {error && (
          <Alert severity="error" sx={{ mb: 2 }}>
            {error}
          </Alert>
        )}

        <form onSubmit={handleSubmit}>
          <TextField
            className="auth-field"
            label="Display Name"
            fullWidth
            margin="normal"
            value={displayName}
            onChange={(e) => setDisplayName(e.target.value)}
            required
            InputProps={{
              startAdornment: (
                <InputAdornment position="start">
                  <PersonIcon />
                </InputAdornment>
              ),
            }}
          />
          <TextField
            className="auth-field"
            label="Email"
            type="email"
            fullWidth
            margin="normal"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
            InputProps={{
              startAdornment: (
                <InputAdornment position="start">
                  <EmailIcon />
                </InputAdornment>
              ),
            }}
          />
          <TextField
            className="auth-field"
            label="Password"
            type="password"
            fullWidth
            margin="normal"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
            InputProps={{
              startAdornment: (
                <InputAdornment position="start">
                  <PasswordIcon />
                </InputAdornment>
              ),
            }}
          />
          <TextField
            className="auth-field"
            label="Confirm Password"
            type="password"
            fullWidth
            margin="normal"
            value={passwordConfirm}
            onChange={(e) => setPasswordConfirm(e.target.value)}
            required
            InputProps={{
              startAdornment: (
                <InputAdornment position="start">
                  <PasswordIcon />
                </InputAdornment>
              ),
            }}
          />
          <Button
            type="submit"
            variant="contained"
            fullWidth
            size="large"
            disabled={loading}
            className="auth-submit-btn"
            sx={{ mt: 2 }}
          >
            {loading ? "Creating account..." : "Sign Up"}
          </Button>
        </form>

        {/* Link back to the login page */}
        <Box sx={{ mt: 2, textAlign: "center" }}>
          <Typography variant="body2">
            Already have an account?{" "}
            <Link to="/login" className="auth-link">
              Sign In
            </Link>
          </Typography>
        </Box>
      </Paper>
    </div>
  );
}
