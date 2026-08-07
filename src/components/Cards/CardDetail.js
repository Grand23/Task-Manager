/** CardDetail.js
 * A dialog component for viewing and editing the details of a card.
 * It allows the user to update the card's title, description,
 * deadline, and priority.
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
  Typography,
  Chip,
  FormControl,
  InputLabel,
  Select,
  MenuItem,
} from "@mui/material";
// Import Firestore functions
import { doc, updateDoc, serverTimestamp } from "firebase/firestore";
// Import the Firestore database instance
import { db } from "../../firebase/config";
// Import date formatting utility
import { format } from "date-fns";
// Import toast for user feedback
import toast from "react-hot-toast";

/**
 * CardDetail component.
 * Renders a dialog to view and edit a card.
 *
 * @param {object} props - Component props.
 * @param {boolean} props.open - Whether the dialog is open.
 * @param {Function} props.onClose - Callback to close the dialog.
 * @param {object} props.card - The card data object.
 * @param {string} props.boardId - The ID of the parent board.
 * @returns {JSX.Element} The card detail dialog.
 */
export default function CardDetail({ open, onClose, card, boardId }) {
  // State for the card form fields, initialized from the card prop
  const [title, setTitle] = useState(card?.title || "");
  const [description, setDescription] = useState(card?.description || "");
  const [deadline, setDeadline] = useState(
    card?.deadline ? format(card.deadline.toDate(), "yyyy-MM-dd") : "",
  );
  const [priority, setPriority] = useState(card?.priority || "Medium");
  const [loading, setLoading] = useState(false);

  /**
   * Updates the card in Firestore with the current form values.
   */
  async function handleUpdate() {
    try {
      setLoading(true);
      // Update the card document
      await updateDoc(doc(db, "cards", card.id), {
        title: title.trim(),
        description: description.trim(),
        deadline: deadline ? new Date(deadline) : null,
        priority: priority,
        updatedAt: serverTimestamp(),
      });
      toast.success("Card updated successfully!");
      onClose();
    } catch (error) {
      toast.error("Failed to update card");
    } finally {
      setLoading(false);
    }
  }

  return (
    <Dialog open={open} onClose={onClose} maxWidth="sm" fullWidth>
      <DialogTitle>Card Details</DialogTitle>
      <DialogContent>
        <TextField
          label="Card Title"
          fullWidth
          margin="normal"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
        />
        <TextField
          label="Description"
          fullWidth
          margin="normal"
          multiline
          rows={4}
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

        {/* Display assigned members */}
        {card?.assignedTo && card.assignedTo.length > 0 && (
          <Box sx={{ mt: 2 }}>
            <Typography variant="subtitle2" gutterBottom>
              Assigned To:
            </Typography>
            <Box sx={{ display: "flex", gap: 1, flexWrap: "wrap" }}>
              {card.assignedTo.map((email) => (
                <Chip key={email} label={email} size="small" />
              ))}
            </Box>
          </Box>
        )}
      </DialogContent>
      <DialogActions>
        <Button onClick={onClose}>Cancel</Button>
        <Button onClick={handleUpdate} variant="contained" disabled={loading}>
          Update Card
        </Button>
      </DialogActions>
    </Dialog>
  );
}
