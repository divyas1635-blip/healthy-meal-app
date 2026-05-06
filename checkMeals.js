import mongoose from "mongoose";
import dotenv from "dotenv";
import Meal from "../models/Meal.js";
import path from "path";
import { fileURLToPath } from "url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

dotenv.config({ path: path.join(__dirname, "../.env") });

const checkMeals = async () => {
    try {
        await mongoose.connect(process.env.MONGO_URI);
        const count = await Meal.countDocuments();
        console.log(`Meal Count: ${count}`);
        const sample = await Meal.findOne();
        console.log("Sample:", sample);
        process.exit();
    } catch (error) {
        console.error("Error:", error);
        process.exit(1);
    }
};

checkMeals();
