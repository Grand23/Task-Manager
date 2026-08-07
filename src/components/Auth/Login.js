/** Login.js
 * Renders an animated, stylish login page for users to sign in
 * with email/password or Google. The design uses a gradient
 * animated background with floating shapes and an entering card.
 */

// Import React hooks for state management
import React, { useState } from "react";
// Import navigation utilities from react-router-dom
import { useNavigate, Link } from "react-router-dom";
// Import Material UI components for the login form
import {
  Paper,
  TextField,
  Button,
  Typography,
  Box,
  Divider,
  Alert,
  InputAdornment,
} from "@mui/material";
// Import icons for the login form
import {
  Google as GoogleIcon,
  Email as EmailIcon,
  Password as PasswordIcon,
  CheckCircle as CheckIcon,
} from "@mui/icons-material";
// Import the authentication hook
import { useAuth } from "../../contexts/AuthContext";
// Import toast for user feedback notifications
import toast from "react-hot-toast";

/**
 * Login component.
 *
 * @returns {JSX.Element} The login page.
 */
export default function Login() {
  // State for form fields
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  // Get the login functions from the auth context
  const { login, loginWithGoogle } = useAuth();
  // Hook for programmatic navigation
  const navigate = useNavigate();

  /**
   * Handles email/password sign in.
   *
   * @param {Event} e - The form submit event.
   */
  async function handleSubmit(e) {
    e.preventDefault();
    try {
      setError("");
      setLoading(true);
      await login(email, password);
      toast.success("Logged in successfully!");
      navigate("/");
    } catch (error) {
      setError("Failed to sign in: " + error.message);
      toast.error("Failed to sign in");
    } finally {
      setLoading(false);
    }
  }

  /**
   * Handles Google sign in.
   */
  async function handleGoogleSignIn() {
    try {
      setError("");
      setLoading(true);
      await loginWithGoogle();
      toast.success("Logged in with Google!");
      navigate("/");
    } catch (error) {
      setError("Failed to sign in with Google: " + error.message);
      toast.error("Failed to sign in with Google");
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
        <Typography
          variant="h4"
          align="center"
          gutterBottom
          className="auth-title"
        >
          Task Manager
        </Typography>
        <Typography
          variant="h6"
          align="center"
          color="textSecondary"
          gutterBottom
        >
          Welcome Back
        </Typography>

        {error && (
          <Alert severity="error" sx={{ mb: 2 }}>
            {error}
          </Alert>
        )}

        <form onSubmit={handleSubmit}>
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
          <Button
            type="submit"
            variant="contained"
            fullWidth
            size="large"
            disabled={loading}
            className="auth-submit-btn"
            sx={{ mt: 2 }}
          >
            {loading ? "Signing in..." : "Sign In"}
          </Button>
        </form>

        <Divider sx={{ my: 2 }}>OR</Divider>

        <Button
          variant="outlined"
          fullWidth
          onClick={handleGoogleSignIn}
          disabled={loading}
          startIcon={<GoogleIcon />}
          className="auth-google-btn"
        >
          Sign In with Google
        </Button>

        <Box sx={{ mt: 2, textAlign: "center" }}>
          <Typography variant="body2">
            Don't have an account?{" "}
            <Link to="/register" className="auth-link">
              Sign Up
            </Link>
          </Typography>
        </Box>
      </Paper>
    </div>
  );
}
