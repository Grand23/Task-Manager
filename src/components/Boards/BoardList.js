/** BoardList.js
 * Displays the list of boards that the current user is a member of.
 * It listens to real-time Firestore updates and provides a button
 * to create a new board.
 */

// Import React hooks
import React, { useEffect, useState } from "react";
// Import navigation hook
import { useNavigate } from "react-router-dom";
// Import Material UI components
import {
  Container,
  Grid,
  Button,
  Typography,
  Box,
  CircularProgress,
} from "@mui/material";
// Import the add icon
import { Add as AddIcon } from "@mui/icons-material";
// Import Firestore functions
import { collection, query, where, onSnapshot } from "firebase/firestore";
// Import the Firestore database instance
import { db } from "../../firebase/config";
// Import the auth hook
import { useAuth } from "../../contexts/AuthContext";
// Import child components
import BoardCard from "./BoardCard";
import CreateBoard from "./CreateBoard";

/**
 * BoardList component.
 * Displays all boards the current user belongs to.
 *
 * @returns {JSX.Element} The boards list page.
 */
export default function BoardList() {
  // State for boards data
  const [boards, setBoards] = useState([]);
  // Loading state
  const [loading, setLoading] = useState(true);
  // State to control the create board dialog
  const [createOpen, setCreateOpen] = useState(false);

  // Get the current authenticated user
  const { currentUser } = useAuth();
  // Hook for programmatic navigation
  const navigate = useNavigate();

  // Fetch boards in real-time when the user changes
  useEffect(() => {
    // If no user is logged in, do nothing
    if (!currentUser) return;

    // Build a query to get boards where the user is a member
    const q = query(
      collection(db, "boards"),
      where("members", "array-contains", currentUser.email),
    );

    // Subscribe to real-time updates
    const unsubscribe = onSnapshot(
      q,
      (snapshot) => {
        const boardData = [];
        snapshot.forEach((doc) => {
          boardData.push({ id: doc.id, ...doc.data() });
        });
        setBoards(boardData);
        setLoading(false);
      },
      (error) => {
        console.error("Error fetching boards:", error);
        setLoading(false);
      },
    );

    // Cleanup: unsubscribe when the component unmounts
    return () => unsubscribe();
  }, [currentUser]);

  // Show a loading spinner while fetching boards
  if (loading) {
    return (
      <Box sx={{ display: "flex", justifyContent: "center", mt: 4 }}>
        <CircularProgress />
      </Box>
    );
  }

  return (
    <Container maxWidth="lg" sx={{ mt: 4 }}>
      {/* Header with title and create button */}
      <Box
        sx={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          mb: 4,
        }}
      >
        <Typography variant="h4">My Boards</Typography>
        <Button
          variant="contained"
          startIcon={<AddIcon />}
          onClick={() => setCreateOpen(true)}
        >
          Create Board
        </Button>
      </Box>

      {/* Show empty state or grid of boards */}
      {boards.length === 0 ? (
        <Box sx={{ textAlign: "center", mt: 4 }}>
          <Typography variant="h6" color="textSecondary">
            No boards yet. Create your first board!
          </Typography>
        </Box>
      ) : (
        <Grid container spacing={3}>
          {boards.map((board) => (
            <Grid item xs={12} sm={6} md={4} key={board.id}>
              {/* Navigate to the board detail when a card is clicked */}
              <BoardCard
                board={board}
                onClick={() => navigate(`/board/${board.id}`)}
              />
            </Grid>
          ))}
        </Grid>
      )}

      {/* Create board dialog */}
      <CreateBoard open={createOpen} onClose={() => setCreateOpen(false)} />
    </Container>
  );
}
