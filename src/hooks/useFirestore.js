/** useFirestore.js
 * A custom React hook that provides a reusable interface for
 * interacting with Firestore collections. It handles common
 * operations like adding, updating, and deleting documents,
 * as well as listening to real-time updates.
 */

import { useState, useEffect } from "react";
import {
  collection,
  onSnapshot,
  addDoc,
  updateDoc,
  deleteDoc,
  doc,
} from "firebase/firestore";
import { db } from "../firebase/config";

/**
 * Hook to manage documents in a given Firestore collection.
 *
 * @param {string} collectionName - The name of the Firestore collection.
 * @returns {object} An object with { documents, loading, addDocument, updateDocument, deleteDocument }.
 */
export default function useFirestore(collectionName) {
  // State to hold the list of documents from the collection
  const [documents, setDocuments] = useState([]);
  // Loading state to show spinners while data is being fetched
  const [loading, setLoading] = useState(true);

  // Set up a real-time listener when the collection name changes
  useEffect(() => {
    // Skip if no collection name is provided
    if (!collectionName) return;

    // Create a reference to the collection
    const colRef = collection(db, collectionName);

    // Subscribe to real-time updates from Firestore
    const unsubscribe = onSnapshot(
      colRef,
      (snapshot) => {
        // Map each document to an object with its id and data
        const data = snapshot.docs.map((doc) => ({
          id: doc.id,
          ...doc.data(),
        }));
        setDocuments(data);
        setLoading(false);
      },
      (error) => {
        // Log any errors that occur during real-time updates
        console.error(`Error fetching ${collectionName}:`, error);
        setLoading(false);
      },
    );

    // Cleanup: unsubscribe from the listener when component unmounts
    return () => unsubscribe();
  }, [collectionName]);

  /**
   * Adds a new document to the collection.
   *
   * @param {object} data - The data to add.
   * @returns {Promise} The result of the addDoc operation.
   */
  async function addDocument(data) {
    try {
      return await addDoc(collection(db, collectionName), data);
    } catch (error) {
      console.error(`Error adding document to ${collectionName}:`, error);
      throw error;
    }
  }

  /**
   * Updates an existing document in the collection.
   *
   * @param {string} id - The ID of the document to update.
   * @param {object} data - The fields to update.
   * @returns {Promise} The result of the updateDoc operation.
   */
  async function updateDocument(id, data) {
    try {
      const docRef = doc(db, collectionName, id);
      return await updateDoc(docRef, data);
    } catch (error) {
      console.error(`Error updating document ${id}:`, error);
      throw error;
    }
  }

  /**
   * Deletes a document from the collection.
   *
   * @param {string} id - The ID of the document to delete.
   * @returns {Promise} The result of the deleteDoc operation.
   */
  async function deleteDocument(id) {
    try {
      const docRef = doc(db, collectionName, id);
      return await deleteDoc(docRef);
    } catch (error) {
      console.error(`Error deleting document ${id}:`, error);
      throw error;
    }
  }

  // Return the state and helper functions to the calling component
  return {
    documents,
    loading,
    addDocument,
    updateDocument,
    deleteDocument,
  };
}
