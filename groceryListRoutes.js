import express from "express";
import {
  createGroceryList,
  getGroceryLists,
  getGroceryList,
  updateGroceryList,
  deleteGroceryList,
  addItemToList,
  updateItemInList,
  removeItemFromList,
} from "../controllers/groceryListController.js";
import { authenticateToken } from "../middleware/auth.js";

const router = express.Router();

// Create grocery list
router.post("/", authenticateToken, createGroceryList);

// Get all user's grocery lists
router.get("/", authenticateToken, getGroceryLists);

// Get single grocery list
router.get("/:id", authenticateToken, getGroceryList);

// Update grocery list
router.put("/:id", authenticateToken, updateGroceryList);

// Delete grocery list
router.delete("/:id", authenticateToken, deleteGroceryList);

// Add item to grocery list
router.post("/:id/items", authenticateToken, addItemToList);

// Update item in grocery list
router.put("/:id/items/:itemId", authenticateToken, updateItemInList);

// Remove item from grocery list
router.delete("/:id/items/:itemId", authenticateToken, removeItemFromList);

export default router;
