import express from "express";
import { generateDietPlanCode, getDietPlanByCode, getUserDietPlans, saveDietPlan } from "../controllers/mealPlanController.js";
import { authenticateToken } from "../middleware/auth.js";

const router = express.Router();

// Generate diet plan code
router.post("/generate", authenticateToken, generateDietPlanCode);

// Save generated diet plan
router.post("/save", authenticateToken, saveDietPlan);

// Get user's diet plans
router.get("/", authenticateToken, getUserDietPlans);

// Get diet plan by code
router.get("/:code", getDietPlanByCode);

export default router;
