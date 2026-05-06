import mongoose from "mongoose";

const dietPlanSchema = new mongoose.Schema(
  {
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
    code: {
      type: String,
      required: true,
      unique: true,
    },
    planType: {
      type: String,
      enum: ["weight-loss", "muscle-gain", "maintenance", "keto", "vegan", "paleo"],
      default: "maintenance",
    },
    goals: {
      type: String,
      required: true,
    },
    description: {
      type: String,
      required: true,
    },
    meals: [{
      day: {
        type: String,
        enum: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"],
        required: true,
      },
      breakfast: {
        name: String,
        calories: Number,
        description: String,
      },
      lunch: {
        name: String,
        calories: Number,
        description: String,
      },
      dinner: {
        name: String,
        calories: Number,
        description: String,
      },
      snacks: [{
        name: String,
        calories: Number,
        description: String,
      }],
    }],
    generatedAt: {
      type: Date,
      default: Date.now,
    },
  },
  { timestamps: true }
);

export default mongoose.model("DietPlan", dietPlanSchema);
