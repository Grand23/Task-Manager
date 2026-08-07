/** CreateBoard.js
 * A dialog component for creating a new board. It allows the user
 * to enter a board title, description, and add member emails.
 * Creating a board initializes it with three default lists:
 * To Do, In Progress, and Done.
 *
 * The dialog is fully theme-aware (works in light and dark mode)
 * and styled with an animated, modern layout.
 */

// Import React hooks
import React, { useState } from "react";
// Import Material UI components for the dialog
import {
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  TextField,
  Button,
  Chip,
  Box,
  Typography,
  InputAdornment,
  Divider,
  IconButton,
} from "@mui/material";
// Import icons
import {
  Title as TitleIcon,
  Description as DescriptionIcon,
  PersonAdd as PersonAddIcon,
  Dashboard as LogoIcon,
  Close as CloseIcon,
} from "@mui/icons-material";
// Import Firestore functions
import { collection, addDoc, serverTimestamp } from "firebase/firestore";
// Import the Firestore database instance
import { db } from "../../firebase/config";
// Import the auth hook
import { useAuth } from "../../contexts/AuthContext";
// Import toast for user feedback
import toast from "react-hot-toast";

/**
 * CreateBoard component.
 * Renders a dialog to create a new board.
 *
 * @param {object} props - Component props.
 * @param {boolean} props.open - Whether the dialog is open.
 * @param {Function} props.onClose - Callback to close the dialog.
 * @returns {JSX.Element} The create board dialog.
 */
export default function CreateBoard({ open, onClose }) {
  // State for the board form fields
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [memberEmail, setMemberEmail] = useState("");
  const [members, setMembers] = useState([]);
  const [loading, setLoading] = useState(false);

  // Get the current authenticated user
  const { currentUser } = useAuth();

  /**
   * Adds a member email to the members list.
   */
  function handleAddMember() {
    // Only add if the email is not empty and not already in the list
    if (memberEmail && !members.includes(memberEmail)) {
      setMembers([...members, memberEmail]);
      setMemberEmail("");
    }
  }

  /**
   * Removes a member email from the members list.
   *
   * @param {string} email - The email to remove.
   */
  function handleRemoveMember(email) {
    setMembers(members.filter((m) => m !== email));
  }

  /**
   * Creates a new board in Firestore.
   */
  async function handleCreateBoard() {
    // Validate that a title was provided
    if (!title.trim()) {
      toast.error("Please enter a board title");
      return;
    }

    try {
      setLoading(true);
      // Build the board data object
      const boardData = {
        title: title.trim(),
        description: description.trim(),
        members: members,
        createdBy: currentUser.uid,
        createdByEmail: currentUser.email,
        // Initialize default lists for the board
        lists: {
          "list-1": {
            id: "list-1",
            title: "To Do",
            cardIds: [],
          },
          "list-2": {
            id: "list-2",
            title: "In Progress",
            cardIds: [],
          },
          "list-3": {
            id: "list-3",
            title: "Done",
            cardIds: [],
          },
        },
        listOrder: ["list-1", "list-2", "list-3"],
        createdAt: serverTimestamp(),
        updatedAt: serverTimestamp(),
      };

      // Add the board document to Firestore
      await addDoc(collection(db, "boards"), boardData);
      toast.success("Board created successfully!");
      // Reset the form and close the dialog
      onClose();
      setTitle("");
      setDescription("");
      setMembers([]);
    } catch (error) {
      toast.error("Failed to create board: " + error.message);
    } finally {
      setLoading(false);
    }
  }

  return (
    <Dialog
      open={open}
      onClose={onClose}
      maxWidth="sm"
      fullWidth
      PaperProps={{
        className: "create-board-paper",
        elevation: 16,
      }}
    >
      {/* Gradient header banner */}
      <Box className="create-board-header">
        <Box className="create-board-blob" />
        <Box className="auth-brand">
          <LogoIcon className="auth-brand-icon" />
        </Box>
        <DialogTitle className="create-board-title">
          Create New Board
        </DialogTitle>
        <Typography className="create-board-subtitle">
          Set up a new collaborative workspace
        </Typography>
        <IconButton
          onClick={onClose}
          aria-label="close"
          className="create-board-close"
        >
          <CloseIcon />
        </IconButton>
      </Box>

      <DialogContent dividers className="create-board-content">
        <TextField
          label="Board Title"
          fullWidth
          margin="normal"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          required
          className="create-board-field"
          InputProps={{
            startAdornment: (
              <InputAdornment position="start">
                <TitleIcon />
              </InputAdornment>
            ),
          }}
        />
        <TextField
          label="Description"
          fullWidth
          margin="normal"
          multiline
          rows={3}
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          className="create-board-field"
          InputProps={{
            startAdornment: (
              <InputAdornment position="start">
                <DescriptionIcon />
              </InputAdornment>
            ),
          }}
        />

        <Divider sx={{ my: 2 }}>Add Members</Divider>

        <Box className="create-board-member-row">
          <TextField
            label="Add Member (email)"
            fullWidth
            margin="normal"
            value={memberEmail}
            onChange={(e) => setMemberEmail(e.target.value)}
            onKeyPress={(e) => e.key === "Enter" && handleAddMember()}
            className="create-board-field"
            InputProps={{
              startAdornment: (
                <InputAdornment position="start">
                  <PersonAddIcon />
                </InputAdornment>
              ),
            }}
          />
          <Button
            variant="outlined"
            color="primary"
            onClick={handleAddMember}
            className="create-board-add-member"
            startIcon={<PersonAddIcon />}
          >
            Add
          </Button>
        </Box>

        {/* Display the list of added members */}
        <Box sx={{ mt: 2, display: "flex", flexWrap: "wrap", gap: 1 }}>
          {members.map((member) => (
            <Chip
              key={member}
              label={member}
              onDelete={() => handleRemoveMember(member)}
              color="primary"
              variant="outlined"
            />
          ))}
        </Box>
      </DialogContent>

      <DialogActions className="create-board-actions">
        <Button onClick={onClose} className="create-board-cancel">
          Cancel
        </Button>
        <Button
          onClick={handleCreateBoard}
          variant="contained"
          disabled={loading}
          className="auth-submit-btn create-board-submit"
        >
          {loading ? "Creating..." : "Create Board"}
        </Button>
      </DialogActions>
    </Dialog>
  );
}
