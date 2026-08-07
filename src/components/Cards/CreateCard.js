/** CreateCard.js
 * A dialog component for creating a new card within a board list.
 * It captures the card's title, description, deadline, priority,
 * and assigned members, then saves it to Firestore.
 */

// Import React hooks
import React, { useState } from "react";
// Import Material UI components for the dialog and form
import {
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  TextField,
  Button,
  Box,
  FormControl,
  InputLabel,
  Select,
  MenuItem,
  Chip,
} from "@mui/material";
// Import Firestore functions
import {
  collection,
  addDoc,
  updateDoc,
  doc,
  serverTimestamp,
} from "firebase/firestore";
// Import the Firestore database instance
import { db } from "../../firebase/config";
// Import the auth hook
import { useAuth } from "../../contexts/AuthContext";
// Import the notifications hook
import { useNotifications } from "../../contexts/NotificationContext";
// Import toast for user feedback
import toast from "react-hot-toast";

/**
 * CreateCard component.
 * Renders a dialog to create a new card.
 *
 * @param {object} props - Component props.
 * @param {boolean} props.open - Whether the dialog is open.
 * @param {Function} props.onClose - Callback to close the dialog.
 * @param {string} props.boardId - The ID of the parent board.
 * @param {string} props.listId - The ID of the list to add the card to.
 * @param {object} props.board - The board data object.
 * @returns {JSX.Element} The create card dialog.
 */
export default function CreateCard({ open, onClose, boardId, listId, board }) {
  // State for the card form fields
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [deadline, setDeadline] = useState("");
  const [priority, setPriority] = useState("Medium");
  const [assignedEmail, setAssignedEmail] = useState("");
  const [assignedTo, setAssignedTo] = useState([]);
  const [loading, setLoading] = useState(false);

  // Get the current authenticated user
  const { currentUser } = useAuth();
  // Get the notification creation function
  const { createNotification } = useNotifications();

  /**
   * Adds an assigned user email to the assignedTo list.
   */
  function handleAddAssignedUser() {
    // Only add if the email is not empty and not already in the list
    if (assignedEmail && !assignedTo.includes(assignedEmail)) {
      setAssignedTo([...assignedTo, assignedEmail]);
      setAssignedEmail("");
    }
  }

  /**
   * Removes an assigned user email from the assignedTo list.
   *
   * @param {string} email - The email to remove.
   */
  function handleRemoveAssignedUser(email) {
    setAssignedTo(assignedTo.filter((user) => user !== email));
  }

  /**
   * Creates a new card in Firestore and updates the board.
   */
  async function handleCreateCard() {
    // Validate that a title was provided
    if (!title.trim()) {
      toast.error("Please enter a card title.");
      return;
    }
    try {
      setLoading(true);

      // Build the card data object
      const cardData = {
        title: title.trim(),
        description: description.trim(),
        deadline: deadline ? new Date(deadline) : null,
        priority: priority,
        assignedTo: assignedTo,
        createdBy: currentUser.uid,
        createdByEmail: currentUser.email,
        boardId: boardId,
        listId: listId,
        createdAt: serverTimestamp(),
        updatedAt: serverTimestamp(),
      };

      // Add the card document to Firestore
      const cardRef = await addDoc(collection(db, "cards"), cardData);

      // Update the board to include the new card in the list
      const boardRef = doc(db, "boards", boardId);
      const list = board.lists[listId];

      await updateDoc(boardRef, {
        [`lists.${listId}.cardIds`]: [...(list.cardIds || []), cardRef.id],
        updatedAt: serverTimestamp(),
      });

      // Send notifications to assigned users
      assignedTo.forEach((email) => {
        createNotification({
          userId: email,
          type: "card_assigned",
          message: `You have been assigned to the card "${title}" in board "${board.title}".`,
          boardId: boardId,
          cardId: cardRef.id,
        });
      });

      toast.success("Card created successfully");
      onClose();
      resetForm();
    } catch (error) {
      toast.error("Failed to create card: " + error.message);
    } finally {
      setLoading(false);
    }
  }

  /**
   * Resets the form fields to their default values.
   */
  function resetForm() {
    setTitle("");
    setDescription("");
    setDeadline("");
    setPriority("Medium");
    setAssignedEmail("");
    setAssignedTo([]);
  }

  return (
    <Dialog open={open} onClose={onClose} maxWidth="sm" fullWidth>
      <DialogTitle>Create New Card</DialogTitle>
      <DialogContent>
        <TextField
          label="Card Title"
          fullWidth
          margin="normal"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          required
        />
        <TextField
          label="Description"
          fullWidth
          margin="normal"
          multiline
          rows={3}
          value={description}
          onChange={(e) => setDescription(e.target.value)}
        />
        <TextField
          label="Deadline"
          type="datetime-local"
          fullWidth
          margin="normal"
          value={deadline}
          onChange={(e) => setDeadline(e.target.value)}
          InputLabelProps={{ shrink: true }}
        />
        <FormControl fullWidth margin="normal">
          <InputLabel>Priority</InputLabel>
          <Select
            value={priority}
            onChange={(e) => setPriority(e.target.value)}
            label="Priority"
          >
            <MenuItem value="Low">Low</MenuItem>
            <MenuItem value="Medium">Medium</MenuItem>
            <MenuItem value="High">High</MenuItem>
          </Select>
        </FormControl>

        <Box sx={{ mt: 2 }}>
          <TextField
            label="Assign Member (Email)"
            fullWidth
            margin="normal"
            value={assignedEmail}
            onChange={(e) => setAssignedEmail(e.target.value)}
            onKeyPress={(e) => e.key === "Enter" && handleAddAssignedUser()}
          />
          <Button
            variant="outlined"
            onClick={handleAddAssignedUser}
            sx={{ mt: 1 }}
          >
            Add Member
          </Button>
        </Box>
        {/* Display the assigned members */}
        <Box sx={{ mt: 2, display: "flex", flexWrap: "wrap", gap: 1 }}>
          {assignedTo.map((email) => (
            <Chip
              key={email}
              label={email}
              onDelete={() => handleRemoveAssignedUser(email)}
            />
          ))}
        </Box>
      </DialogContent>
      <DialogActions>
        <Button onClick={onClose} disabled={loading}>
          Cancel
        </Button>
        <Button
          onClick={handleCreateCard}
          variant="contained"
          disabled={loading}
        >
          Create Card
        </Button>
      </DialogActions>
    </Dialog>
  );
}
