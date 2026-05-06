import NutritionEntry from "../models/NutritionEntry.js";
import Meal from "../models/Meal.js";

export const logNutritionEntry = async (req, res) => {
  try {
    const { mealId, mealName, calories, protein, carbs, fat, fiber, sugar, sodium, mealType, date } = req.body;

    const entry = await NutritionEntry.create({
      userId: req.user.id,
      mealId,
      mealName,
      calories,
      protein,
      carbs,
      fat,
      fiber,
      sugar,
      sodium,
      mealType,
      date: date || new Date(),
    });

    res.status(201).json({ success: true, entry });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

export const getNutritionEntries = async (req, res) => {
  try {
    const { date, startDate, endDate } = req.query;

    let query = { userId: req.user.id };

    if (date) {
      const startOfDay = new Date(date);
      startOfDay.setHours(0, 0, 0, 0);
      const endOfDay = new Date(date);
      endOfDay.setHours(23, 59, 59, 999);
      query.date = { $gte: startOfDay, $lte: endOfDay };
    } else if (startDate && endDate) {
      query.date = { $gte: new Date(startDate), $lte: new Date(endDate) };
    }

    const entries = await NutritionEntry.find(query).sort({ date: -1 });
    res.status(200).json({ success: true, entries });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

export const getDailyNutritionSummary = async (req, res) => {
  try {
    const { date } = req.query;
    const targetDate = date ? new Date(date) : new Date();

    const startOfDay = new Date(targetDate);
    startOfDay.setHours(0, 0, 0, 0);
    const endOfDay = new Date(targetDate);
    endOfDay.setHours(23, 59, 59, 999);

    const entries = await NutritionEntry.find({
      userId: req.user.id,
      date: { $gte: startOfDay, $lte: endOfDay },
    });

    const summary = entries.reduce(
      (acc, entry) => {
        acc.calories += entry.calories;
        acc.protein += entry.protein;
        acc.carbs += entry.carbs;
        acc.fat += entry.fat;
        acc.fiber += entry.fiber;
        acc.sugar += entry.sugar;
        acc.sodium += entry.sodium;
        return acc;
      },
      { calories: 0, protein: 0, carbs: 0, fat: 0, fiber: 0, sugar: 0, sodium: 0 }
    );

    res.status(200).json({ success: true, summary, entries });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

export const updateNutritionEntry = async (req, res) => {
  try {
    const { id } = req.params;
    const updates = req.body;

    const entry = await NutritionEntry.findByIdAndUpdate(id, updates, { new: true });

    if (!entry) {
      return res.status(404).json({ success: false, message: "Nutrition entry not found" });
    }

    res.status(200).json({ success: true, entry });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

export const deleteNutritionEntry = async (req, res) => {
  try {
    const { id } = req.params;

    await NutritionEntry.findByIdAndDelete(id);
    res.status(200).json({ success: true, message: "Nutrition entry deleted" });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

export const getNutritionGoals = async (req, res) => {
  try {
    // In a real app, this would be stored in a user profile or separate goals collection
    const defaultGoals = {
      calories: 2200,
      protein: 150,
      carbs: 250,
      fat: 70,
      fiber: 25,
      sugar: 50,
      sodium: 2300,
    };

    res.status(200).json({ success: true, goals: defaultGoals });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};
