/** BoardCard.js
 * Displays a single board as a clickable card.
 * Used within the BoardList grid to give users a visual overview
 * of each board they belong to.
 */

import React from "react";
import {
  Card,
  CardContent,
  Typography,
  Box,
  Chip,
  Avatar,
  AvatarGroup,
  IconButton,
} from "@mui/material";
// Icons for visual cues on the card
import {
  Description as DescriptionIcon,
  People as PeopleIcon,
  Delete as DeleteIcon,
} from "@mui/icons-material";
// Import Firestore functions for deleting a board
import { doc, deleteDoc } from "firebase/firestore";
// Import the Firestore database instance
import { db } from "../../firebase/config";
// Import toast for user feedback
import toast from "react-hot-toast";

/**
 * BoardCard component.
 *
 * @param {object} props - Component props.
 * @param {object} props.board - The board data object.
 * @param {Function} props.onClick - Callback fired when the card is clicked.
 * @param {Function} props.onDelete - Callback fired when the delete button is clicked.
 * @returns {JSX.Element} The rendered board card.
 */
export default function BoardCard({ board, onClick, onDelete }) {
  // Count the number of members on the board
  const memberCount = board.members?.length || 0;

  /**
   * Deletes the board from Firestore.
   * Stops propagation so the card's onClick navigation is not triggered.
   *
   * @param {Event} e - The click event.
   */
  async function handleDelete(e) {
    e.stopPropagation();
    // Confirm before deleting
    if (
      !window.confirm(`Delete board "${board.title}"? This cannot be undone.`)
    ) {
      return;
    }
    try {
      await deleteDoc(doc(db, "boards", board.id));
      toast.success("Board deleted successfully");
      // Notify the parent so it can update its local list if needed
      if (onDelete) onDelete(board.id);
    } catch (error) {
      toast.error("Failed to delete board: " + error.message);
    }
  }

  // Estimate the number of cards by summing all lists' cardIds
  const cardCount =
    board.listOrder?.reduce(
      (total, listId) => total + (board.lists?.[listId]?.cardIds?.length || 0),
      0,
    ) || 0;

  return (
    <Card
      onClick={onClick}
      sx={{
        cursor: "pointer",
        height: "100%",
        display: "flex",
        flexDirection: "column",
        transition: "0.2s",
        // Add a hover effect to make the card feel interactive
        "&:hover": {
          transform: "translateY(-4px)",
          boxShadow: 6,
        },
      }}
    >
      <CardContent>
        {/* Board title with delete button */}
        <Box
          sx={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
          }}
        >
          <Typography variant="h6" gutterBottom sx={{ flexGrow: 1 }}>
            {board.title}
          </Typography>
          <IconButton
            onClick={handleDelete}
            aria-label={`Delete board ${board.title}`}
            size="small"
            color="error"
            sx={{ alignItems: "flex-start", mb: 1 }}
          >
            <DeleteIcon fontSize="small" />
          </IconButton>
        </Box>

        {/* Board description (truncated if too long) */}
        {board.description && (
          <Typography
            variant="body2"
            color="textSecondary"
            sx={{
              overflow: "hidden",
              textOverflow: "ellipsis",
              display: "-webkit-box",
              WebkitLineClamp: 2,
              WebkitBoxOrient: "vertical",
              mb: 2,
            }}
          >
            {board.description}
          </Typography>
        )}

        {/* Stats and member avatars */}
        <Box
          sx={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            mt: "auto",
          }}
        >
          {/* Card count chip */}
          <Chip
            icon={<DescriptionIcon />}
            label={`${cardCount} cards`}
            size="small"
            variant="outlined"
          />

          {/* Member avatars */}
          {memberCount > 0 ? (
            <AvatarGroup max={3} sx={{ ml: 1 }}>
              {board.members.map((member) => (
                <Avatar
                  key={member}
                  sx={{ width: 24, height: 24, fontSize: "0.8rem" }}
                >
                  {/* Show the first letter of each member email */}
                  {member[0]?.toUpperCase()}
                </Avatar>
              ))}
            </AvatarGroup>
          ) : (
            // Show a people icon if there are no additional members
            <Chip
              icon={<PeopleIcon />}
              label="No members"
              size="small"
              variant="outlined"
            />
          )}
        </Box>
      </CardContent>
    </Card>
  );
}
