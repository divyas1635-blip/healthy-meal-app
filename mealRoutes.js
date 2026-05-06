import express from "express";
import Meal from "../models/Meal.js";
const router = express.Router();

// Get all meals
router.get("/", async (req, res) => {
  try {
    const meals = await Meal.find();
    res.json(meals);
  } catch (err) {
    res.status(500).json({ message: "Server error" });
  }
});

// Add a meal (optional for future admin panel)
router.post("/", async (req, res) => {
  const { name, calories, type, ingredients } = req.body;
  try {
    const newMeal = new Meal({ name, calories, type, ingredients });
    await newMeal.save();
    res.json({ message: "Meal added successfully!", meal: newMeal });
  } catch (err) {
    res.status(500).json({ message: "Server error", error: err.message });
  }
});

export default router;
