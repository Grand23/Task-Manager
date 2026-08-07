/** CardItem.js
 * Displays a single card within a board list. It shows the card's
 * title, description, deadline, priority, and assigned members.
 * Cards can be clicked to open the detail dialog or deleted.
 * CardItem is also draggable within the drag-and-drop system.
 */

// Import React hooks
import React, { useState, useEffect } from "react";
// Import Material UI components
import {
  Paper,
  Typography,
  Box,
  Chip,
  Avatar,
  AvatarGroup,
  IconButton,
} from "@mui/material";
// Import icons
import {
  AccessTime as TimeIcon,
  Delete as DeleteIcon,
} from "@mui/icons-material";
// Import Firestore functions
import {
  doc,
  onSnapshot,
  deleteDoc,
  updateDoc,
  arrayRemove,
} from "firebase/firestore";
// Import the Firestore database instance
import { db } from "../../firebase/config";
// Import date formatting utility
import { format } from "date-fns";
// Import the card detail dialog
import CardDetail from "./CardDetail";
// Import toast for user feedback
import toast from "react-hot-toast";

/**
 * CardItem component.
 * Renders a single draggable card.
 *
 * @param {object} props - Component props.
 * @param {object} props.provided - The drag-and-drop provided object.
 * @param {object} props.snapshot - The drag-and-drop snapshot object.
 * @param {string} props.cardId - The ID of the card.
 * @param {string} props.boardId - The ID of the parent board.
 * @returns {JSX.Element} The card item.
 */
export default function CardItem({ provided, snapshot, cardId, boardId }) {
  // State for the card data
  const [card, setCard] = useState(null);
  // State to control the detail dialog
  const [detailOpen, setDetailOpen] = useState(false);

  // Subscribe to real-time updates for the card document.
  // This ensures newly created and edited cards appear immediately.
  useEffect(() => {
    // Reset card state when the card ID changes
    setCard(null);

    const cardDocRef = doc(db, "cards", cardId);
    const unsubscribe = onSnapshot(
      cardDocRef,
      (docSnapshot) => {
        if (docSnapshot.exists()) {
          setCard({ id: docSnapshot.id, ...docSnapshot.data() });
        } else {
          // Card document no longer exists
          setCard(null);
        }
      },
      (error) => {
        console.error("Error listening to card:", error);
      },
    );

    // Cleanup: unsubscribe when the component unmounts or card ID changes
    return () => unsubscribe();
  }, [cardId]);

  /**
   * Deletes the card and removes it from the board's list.
   *
   * @param {Event} e - The click event.
   */
  async function handleDelete(e) {
    // Stop propagation so the card detail dialog does not open
    e.stopPropagation();
    try {
      // Delete the card document from Firestore
      await deleteDoc(doc(db, "cards", cardId));

      // Also remove the card ID from the board's list
      const boardRef = doc(db, "boards", boardId);
      await updateDoc(boardRef, {
        [`lists.${card.listId}.cardIds`]: arrayRemove(cardId),
      });

      toast.success("Card deleted successfully");
    } catch (error) {
      toast.error("Error deleting card: " + error.message);
    }
  }

  // Determine if the card is overdue based on its deadline
  const isOverdue =
    card?.deadline && new Date(card.deadline.toDate()) < new Date();
  // Format the deadline date if present
  const deadlineLabel = card?.deadline
    ? format(card.deadline.toDate(), "dd/MM/yyyy")
    : null;

  // Don't render anything if the card data has not loaded yet
  if (!card) return null;

  return (
    <>
      <Paper
        ref={provided.innerRef}
        {...provided.draggableProps}
        {...provided.dragHandleProps}
        onClick={() => setDetailOpen(true)}
        sx={{
          p: 2,
          mb: 1,
          cursor: "pointer",
          bgcolor: snapshot.isDragging
            ? (theme) => theme.palette.action.selected
            : "background.paper",
          "&:hover": {
            bgcolor: "action.hover",
          },
          // Highlight overdue cards with a red left border
          borderLeft: isOverdue ? "2px solid red" : "none",
        }}
      >
        <Box sx={{ display: "flex", justifyContent: "space-between" }}>
          {/* Card title */}
          <Typography variant="subtitle1" sx={{ fontWeight: "bold" }}>
            {card.title}
          </Typography>
          {/* Delete button */}
          <IconButton size="small" onClick={handleDelete}>
            <DeleteIcon fontSize="small" />
          </IconButton>
        </Box>

        {/* Card description (truncated to 2 lines) */}
        {card.description && (
          <Typography
            variant="body2"
            color="textSecondary"
            sx={{
              overflow: "hidden",
              textOverflow: "ellipsis",
              display: "-webkit-box",
              WebkitLineClamp: 2,
              WebkitBoxOrient: "vertical",
              mt: 1,
            }}
          >
            {card.description}
          </Typography>
        )}

        {/* Footer with deadline, priority, and members */}
        <Box sx={{ display: "flex", alignItems: "center", mt: 1, gap: 1 }}>
          {/* Deadline chip */}
          {deadlineLabel && (
            <Chip
              icon={<TimeIcon />}
              label={deadlineLabel}
              size="small"
              color={isOverdue ? "error" : "default"}
            />
          )}

          {/* Priority chip */}
          {card.priority && (
            <Chip
              label={card.priority}
              size="small"
              color={
                card.priority === "High"
                  ? "error"
                  : card.priority === "Medium"
                    ? "warning"
                    : "success"
              }
            />
          )}

          {/* Assigned members avatars */}
          {card.assignedTo && card.assignedTo.length > 0 && (
            <AvatarGroup max={3} sx={{ ml: "auto" }}>
              {card.assignedTo.map((user) => (
                <Avatar
                  key={user}
                  sx={{ width: 24, height: 24, fontSize: "0.8rem" }}
                >
                  {user[0]?.toUpperCase()}
                </Avatar>
              ))}
            </AvatarGroup>
          )}
        </Box>
      </Paper>

      {/* Card detail dialog */}
      <CardDetail
        open={detailOpen}
        onClose={() => setDetailOpen(false)}
        card={card}
        boardId={boardId}
      />
    </>
  );
}
