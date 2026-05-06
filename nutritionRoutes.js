import express from "express";
import {
  logNutritionEntry,
  getNutritionEntries,
  getDailyNutritionSummary,
  updateNutritionEntry,
  deleteNutritionEntry,
  getNutritionGoals
} from "../controllers/nutritionController.js";
import { authenticateToken } from "../middleware/auth.js";

const router = express.Router();

// Log a nutrition entry
router.post("/entries", authenticateToken, logNutritionEntry);

// Get nutrition entries (with optional date filtering)
router.get("/entries", authenticateToken, getNutritionEntries);

// Get daily nutrition summary
router.get("/summary", authenticateToken, getDailyNutritionSummary);

// Update a nutrition entry
router.put("/entries/:id", authenticateToken, updateNutritionEntry);

// Delete a nutrition entry
router.delete("/entries/:id", authenticateToken, deleteNutritionEntry);

// Get nutrition goals
router.get("/goals", authenticateToken, getNutritionGoals);

export default router;
