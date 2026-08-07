/** BoardDetail.js
 * Displays the details of a single board, including its lists and
 * cards. It supports drag-and-drop reordering of cards between lists
 * using react-beautiful-dnd, and updates Firestore in real time.
 */

// Import React hooks
import React, { useState, useEffect } from "react";
// Import the route param hook
import { useParams } from "react-router-dom";
// Import drag-and-drop components
import { DragDropContext, Droppable, Draggable } from "react-beautiful-dnd";
// Import Material UI components
import {
  Container,
  Paper,
  Typography,
  Button,
  Box,
  CircularProgress,
} from "@mui/material";
// Import icons
import { Add as AddIcon } from "@mui/icons-material";
// Import Firestore functions
import {
  doc,
  getDoc,
  updateDoc,
  onSnapshot,
  serverTimestamp,
} from "firebase/firestore";
// Import the Firestore database instance
import { db } from "../../firebase/config";
// Import the auth hook
import { useAuth } from "../../contexts/AuthContext";
// Import the notifications hook
import { useNotifications } from "../../contexts/NotificationContext";
// Import child components
import CardItem from "../Cards/CardItem";
import CreateCard from "../Cards/CreateCard";
// Import toast for user feedback
import toast from "react-hot-toast";

/**
 * BoardDetail component.
 * Displays a board with draggable card lists.
 *
 * @returns {JSX.Element} The board detail page.
 */
export default function BoardDetail() {
  // State for the board data
  const [board, setBoard] = useState(null);
  // Loading state
  const [loading, setLoading] = useState(true);
  // State to control the create card dialog
  const [createCardOpen, setCreateCardOpen] = useState(false);
  // State to track which list the new card should be added to
  const [selectedListId, setSelectedListId] = useState(null);

  // Get the board ID from the URL params
  const { boardId } = useParams();
  // Get the current authenticated user
  const { currentUser } = useAuth();
  // Get the notification creation function
  const { createNotification } = useNotifications();

  // Subscribe to real-time updates for the board
  useEffect(() => {
    if (!boardId) return;

    const unsubscribe = onSnapshot(doc(db, "boards", boardId), (doc) => {
      if (doc.exists()) {
        setBoard({ id: doc.id, ...doc.data() });
      }
      setLoading(false);
    });

    // Cleanup: unsubscribe when the component unmounts
    return () => unsubscribe();
  }, [boardId]);

  /**
   * Handles the end of a drag-and-drop operation.
   * Moves a card between lists and updates Firestore.
   *
   * @param {object} result - The drag result from react-beautiful-dnd.
   */
  async function handleDragEnd(result) {
    const { destination, source, draggableId } = result;

    // If dropped outside any droppable, do nothing
    if (!destination) return;

    // If dropped in the same position, do nothing
    if (
      destination.droppableId === source.droppableId &&
      destination.index === source.index
    ) {
      return;
    }

    // Create a shallow copy of the board to update
    const newBoard = { ...board };
    const sourceList = newBoard.lists[source.droppableId];
    const destList = newBoard.lists[destination.droppableId];

    // Remove the card from the source list
    const newSourceCardIds = Array.from(sourceList.cardIds);
    newSourceCardIds.splice(source.index, 1);

    // Add the card to the destination list
    const newDestCardIds = Array.from(destList.cardIds);
    newDestCardIds.splice(destination.index, 0, draggableId);

    // Build the updated lists object
    const newLists = {
      ...newBoard.lists,
      [source.droppableId]: {
        ...sourceList,
        cardIds: newSourceCardIds,
      },
      [destination.droppableId]: {
        ...destList,
        cardIds: newDestCardIds,
      },
    };

    // Update Firestore
    try {
      await updateDoc(doc(db, "boards", boardId), {
        lists: newLists,
        updatedAt: serverTimestamp(),
      });

      // Create a notification if the card moved between different lists
      if (source.droppableId !== destination.droppableId) {
        const card = await getDoc(doc(db, "cards", draggableId));
        if (card.exists()) {
          const cardData = card.data();
          board.members?.forEach((memberEmail) => {
            createNotification({
              userId: memberEmail,
              type: "card_moved",
              message: `Card "${cardData.title}" moved from "${sourceList.title}" to "${destList.title}"`,
              boardId: boardId,
              cardId: draggableId,
            });
          });
        }
      }
    } catch (error) {
      toast.error("Failed to move card");
      console.error("Error updating board: ", error);
    }
  }

  // Show a loading spinner while fetching the board
  if (loading) {
    return (
      <Box sx={{ display: "flex", justifyContent: "center", mt: 4 }}>
        <CircularProgress />
      </Box>
    );
  }

  // Show a message if the board is not found
  if (!board) {
    return (
      <Container>
        <Typography variant="h5" sx={{ mt: 4 }}>
          Board not found
        </Typography>
      </Container>
    );
  }

  return (
    <Container maxWidth="xl" sx={{ mt: 4 }}>
      {/* Board header */}
      <Box sx={{ mb: 4 }}>
        <Typography variant="h4">{board.title}</Typography>
        <Typography color="textSecondary">{board.description}</Typography>
      </Box>

      {/* Drag and drop container */}
      <DragDropContext onDragEnd={handleDragEnd}>
        <Box
          sx={{
            display: "flex",
            gap: 2,
            overflowX: "auto",
            minHeight: "60vh",
          }}
        >
          {/* Render each list */}
          {board.listOrder?.map((listId) => {
            const list = board.lists[listId];
            return (
              <Paper
                key={listId}
                sx={{
                  minWidth: 300,
                  maxWidth: 300,
                  p: 2,
                  bgcolor: "background.default",
                  display: "flex",
                  flexDirection: "column",
                }}
              >
                {/* List title with card count */}
                <Box
                  sx={{
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "center",
                    mb: 2,
                  }}
                >
                  <Typography variant="h6">
                    {list.title}
                    <Typography
                      component="span"
                      variant="body2"
                      color="textSecondary"
                      sx={{ ml: 1 }}
                    >
                      ({list.cardIds?.length || 0})
                    </Typography>
                  </Typography>
                </Box>

                {/* Droppable area for cards */}
                <Droppable droppableId={listId}>
                  {(provided) => (
                    <Box
                      ref={provided.innerRef}
                      {...provided.droppableProps}
                      sx={{ flexGrow: 1, minHeight: 100 }}
                    >
                      {/* Render each card in the list */}
                      {list.cardIds?.map((cardId, index) => (
                        <Draggable
                          key={cardId}
                          draggableId={cardId}
                          index={index}
                        >
                          {(provided, snapshot) => (
                            <CardItem
                              provided={provided}
                              snapshot={snapshot}
                              cardId={cardId}
                              boardId={boardId}
                            />
                          )}
                        </Draggable>
                      ))}
                      {provided.placeholder}
                    </Box>
                  )}
                </Droppable>

                {/* Button to add a new card to this list */}
                <Button
                  startIcon={<AddIcon />}
                  onClick={() => {
                    setSelectedListId(listId);
                    setCreateCardOpen(true);
                  }}
                  sx={{ mt: 1 }}
                >
                  Add Card
                </Button>
              </Paper>
            );
          })}
        </Box>
      </DragDropContext>

      {/* Create card dialog */}
      <CreateCard
        open={createCardOpen}
        onClose={() => {
          setCreateCardOpen(false);
          setSelectedListId(null);
        }}
        boardId={boardId}
        listId={selectedListId}
        board={board}
      />
    </Container>
  );
}
