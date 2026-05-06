import express from "express";
import { addMealToPlan, getMealPlan, deleteMealFromPlan } from "../controllers/mealPlanController.js";
import { authenticateToken } from "../middleware/auth.js";

const router = express.Router();

// Add meal to plan
router.post("/", authenticateToken, addMealToPlan);

// Get user's meal plan
router.get("/", authenticateToken, getMealPlan);

// Delete meal from plan
router.delete("/:id", authenticateToken, deleteMealFromPlan);

export default router;
