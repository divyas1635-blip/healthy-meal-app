import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import connectDB from "./config/db.js";
import authRoutes from "./routes/authRoutes.js";
import mealRoutes from "./routes/mealRoutes.js";
import mealPlanRoutes from "./routes/mealPlanRoutes.js";
import dietPlanRoutes from "./routes/dietPlanRoutes.js";
import groceryListRoutes from "./routes/groceryListRoutes.js";
import nutritionRoutes from "./routes/nutritionRoutes.js";

dotenv.config();
connectDB();

const app = express();

app.use(cors());
app.use(express.json());

// Routes
app.use("/api/auth", authRoutes);
app.use("/api/meals", mealRoutes);
app.use("/api/meal-plans", mealPlanRoutes);
app.use("/api/diet-plans", dietPlanRoutes);
app.use("/api/grocery-lists", groceryListRoutes);
app.use("/api/nutrition", nutritionRoutes);

app.get("/", (req, res) => {
  res.send("Auth backend running...");
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
