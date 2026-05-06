import mongoose from "mongoose";

const mealSchema = new mongoose.Schema({
  name: { type: String, required: true },
  calories: { type: Number, required: true },
  type: { type: String, required: true }, // breakfast, lunch, dinner
  ingredients: [{ type: String }]
}, { timestamps: true });

export default mongoose.model("Meal", mealSchema);
