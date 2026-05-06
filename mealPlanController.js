import MealPlan from "../models/MealPlan.js";
import DietPlan from "../models/DietPlan.js";
import crypto from "crypto";

export const addMealToPlan = async (req, res) => {
  try {
    const { name, calories, image, category, time } = req.body;

    const meal = await MealPlan.create({
      userId: req.user.id,
      name,
      calories,
      image,
      category,
      time,
    });

    res.status(201).json({ success: true, meal });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

export const getMealPlan = async (req, res) => {
  try {
    const meals = await MealPlan.find({ userId: req.user.id });
    res.status(200).json({ success: true, meals });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

export const deleteMealFromPlan = async (req, res) => {
  try {
    await MealPlan.findByIdAndDelete(req.params.id);
    res.status(200).json({ success: true, message: "Meal removed" });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// Helper function to generate sample meals based on plan type
const generateSampleMeals = (planType) => {
  const days = ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"];

  const mealTemplates = {
    "weight-loss": {
      breakfast: [
        { name: "Oatmeal with Berries", calories: 250, description: "Steel-cut oats topped with mixed berries and a dash of cinnamon" },
        { name: "Greek Yogurt Parfait", calories: 220, description: "Low-fat Greek yogurt with granola and fresh fruit" },
        { name: "Smoothie Bowl", calories: 200, description: "Blended spinach, banana, and almond milk with chia seeds" }
      ],
      lunch: [
        { name: "Grilled Chicken Salad", calories: 350, description: "Mixed greens with grilled chicken, cherry tomatoes, and vinaigrette" },
        { name: "Turkey Wrap", calories: 320, description: "Whole wheat wrap with turkey, lettuce, and mustard" },
        { name: "Quinoa Bowl", calories: 380, description: "Quinoa with roasted vegetables and tahini dressing" }
      ],
      dinner: [
        { name: "Baked Salmon", calories: 400, description: "Baked salmon with steamed broccoli and brown rice" },
        { name: "Stir-fried Tofu", calories: 350, description: "Tofu stir-fry with mixed vegetables and low-sodium soy sauce" },
        { name: "Lean Beef Stir-fry", calories: 420, description: "Lean beef with bell peppers and zucchini over quinoa" }
      ],
      snacks: [
        { name: "Apple with Almond Butter", calories: 150, description: "One medium apple with 1 tbsp almond butter" },
        { name: "Carrot Sticks with Hummus", calories: 120, description: "Baby carrots with 2 tbsp hummus" },
        { name: "Greek Yogurt", calories: 100, description: "Plain low-fat Greek yogurt" }
      ]
    },
    "muscle-gain": {
      breakfast: [
        { name: "Protein Pancakes", calories: 450, description: "Whole wheat pancakes with protein powder and banana" },
        { name: "Egg White Omelette", calories: 400, description: "Egg whites with spinach, turkey bacon, and whole grain toast" },
        { name: "Protein Smoothie", calories: 380, description: "Whey protein, banana, peanut butter, and almond milk" }
      ],
      lunch: [
        { name: "Chicken Breast with Rice", calories: 550, description: "Grilled chicken breast with brown rice and green beans" },
        { name: "Tuna Salad Sandwich", calories: 520, description: "Whole grain bread with tuna, avocado, and mixed greens" },
        { name: "Beef and Sweet Potato", calories: 600, description: "Lean beef with baked sweet potato and asparagus" }
      ],
      dinner: [
        { name: "Salmon with Quinoa", calories: 580, description: "Baked salmon with quinoa and roasted vegetables" },
        { name: "Turkey Meatballs", calories: 550, description: "Turkey meatballs with whole wheat pasta and marinara" },
        { name: "Grilled Steak", calories: 620, description: "Lean steak with mashed potatoes and broccoli" }
      ],
      snacks: [
        { name: "Protein Bar", calories: 200, description: "High-protein energy bar" },
        { name: "Cottage Cheese", calories: 160, description: "Low-fat cottage cheese with pineapple" },
        { name: "Trail Mix", calories: 250, description: "Nuts, seeds, and dried fruit" }
      ]
    },
    "maintenance": {
      breakfast: [
        { name: "Avocado Toast", calories: 320, description: "Whole grain toast with avocado and poached egg" },
        { name: "Cereal with Milk", calories: 280, description: "Whole grain cereal with low-fat milk and fruit" },
        { name: "Breakfast Burrito", calories: 350, description: "Whole wheat tortilla with eggs, beans, and salsa" }
      ],
      lunch: [
        { name: "Chicken Caesar Salad", calories: 420, description: "Grilled chicken over romaine with light Caesar dressing" },
        { name: "Vegetable Stir-fry", calories: 380, description: "Mixed vegetables with tofu and brown rice" },
        { name: "Turkey Sandwich", calories: 400, description: "Whole grain bread with turkey, cheese, and veggies" }
      ],
      dinner: [
        { name: "Pasta Primavera", calories: 480, description: "Whole wheat pasta with seasonal vegetables and olive oil" },
        { name: "Baked Chicken", calories: 450, description: "Herb-baked chicken with roasted potatoes and salad" },
        { name: "Fish Tacos", calories: 420, description: "Grilled fish in corn tortillas with cabbage slaw" }
      ],
      snacks: [
        { name: "Fruit Salad", calories: 120, description: "Mixed fresh fruits" },
        { name: "Cheese and Crackers", calories: 180, description: "Whole grain crackers with cheese" },
        { name: "Yogurt with Honey", calories: 150, description: "Greek yogurt with a drizzle of honey" }
      ]
    },
    "keto": {
      breakfast: [
        { name: "Avocado Eggs", calories: 350, description: "Poached eggs on avocado with bacon" },
        { name: "Keto Smoothie", calories: 280, description: "Almond milk, spinach, avocado, and MCT oil" },
        { name: "Cheese Omelette", calories: 320, description: "Cheese and vegetable omelette" }
      ],
      lunch: [
        { name: "Cauliflower Fried Rice", calories: 380, description: "Cauliflower rice with chicken and vegetables" },
        { name: "Salmon Salad", calories: 420, description: "Smoked salmon with mixed greens and olive oil dressing" },
        { name: "Zucchini Noodles", calories: 350, description: "Zoodles with pesto and grilled chicken" }
      ],
      dinner: [
        { name: "Steak with Broccoli", calories: 480, description: "Grilled steak with steamed broccoli and butter" },
        { name: "Chicken Thighs", calories: 450, description: "Baked chicken thighs with cauliflower mash" },
        { name: "Tuna Steak", calories: 420, description: "Seared tuna with asparagus and avocado" }
      ],
      snacks: [
        { name: "Cheese Crisps", calories: 120, description: "Baked cheese crisps" },
        { name: "Avocado Slices", calories: 160, description: "Avocado with salt and pepper" },
        { name: "Almonds", calories: 170, description: "Handful of almonds" }
      ]
    },
    "vegan": {
      breakfast: [
        { name: "Chia Pudding", calories: 280, description: "Chia seeds with almond milk and berries" },
        { name: "Tofu Scramble", calories: 320, description: "Tofu scramble with vegetables and toast" },
        { name: "Smoothie Bowl", calories: 300, description: "Blended fruits with nuts and seeds" }
      ],
      lunch: [
        { name: "Quinoa Salad", calories: 380, description: "Quinoa with chickpeas, cucumber, and tahini dressing" },
        { name: "Lentil Soup", calories: 350, description: "Lentil soup with whole grain bread" },
        { name: "Veggie Wrap", calories: 340, description: "Whole wheat wrap with hummus and vegetables" }
      ],
      dinner: [
        { name: "Stir-fried Tofu", calories: 420, description: "Tofu stir-fry with brown rice and vegetables" },
        { name: "Chickpea Curry", calories: 450, description: "Chickpea curry with basmati rice" },
        { name: "Veggie Burger", calories: 400, description: "Plant-based burger with sweet potato fries" }
      ],
      snacks: [
        { name: "Apple with Peanut Butter", calories: 180, description: "Apple slices with natural peanut butter" },
        { name: "Trail Mix", calories: 200, description: "Nuts, seeds, and dried fruit" },
        { name: "Hummus and Veggies", calories: 150, description: "Carrot sticks with hummus" }
      ]
    },
    "paleo": {
      breakfast: [
        { name: "Eggs and Bacon", calories: 350, description: "Scrambled eggs with bacon and fruit" },
        { name: "Sweet Potato Hash", calories: 320, description: "Sweet potato hash with eggs and spinach" },
        { name: "Fruit Smoothie", calories: 280, description: "Blended fruits with coconut milk" }
      ],
      lunch: [
        { name: "Chicken Salad", calories: 380, description: "Grilled chicken with mixed greens and olive oil dressing" },
        { name: "Fish with Vegetables", calories: 420, description: "Baked fish with roasted vegetables" },
        { name: "Beef Stir-fry", calories: 400, description: "Lean beef stir-fry with broccoli and carrots" }
      ],
      dinner: [
        { name: "Grilled Salmon", calories: 450, description: "Grilled salmon with sweet potato and greens" },
        { name: "Turkey Meatballs", calories: 420, description: "Turkey meatballs with zucchini noodles" },
        { name: "Pork Chops", calories: 480, description: "Grilled pork chops with cauliflower rice" }
      ],
      snacks: [
        { name: "Mixed Nuts", calories: 180, description: "Handful of mixed nuts" },
        { name: "Fruit", calories: 100, description: "Fresh seasonal fruit" },
        { name: "Jerky", calories: 120, description: "Grass-fed beef jerky" }
      ]
    }
  };

  const template = mealTemplates[planType] || mealTemplates["maintenance"];

  return days.map(day => {
    const randomBreakfast = template.breakfast[Math.floor(Math.random() * template.breakfast.length)];
    const randomLunch = template.lunch[Math.floor(Math.random() * template.lunch.length)];
    const randomDinner = template.dinner[Math.floor(Math.random() * template.dinner.length)];
    const randomSnacks = template.snacks.sort(() => 0.5 - Math.random()).slice(0, 2);

    return {
      day,
      breakfast: randomBreakfast,
      lunch: randomLunch,
      dinner: randomDinner,
      snacks: randomSnacks
    };
  });
};

export const generateDietPlanCode = async (req, res) => {
  try {
    let code;
    let isUnique = false;

    // Generate a unique 8-character code
    while (!isUnique) {
      code = crypto.randomBytes(4).toString('hex').toUpperCase();
      const existingPlan = await DietPlan.findOne({ code });
      if (!existingPlan) {
        isUnique = true;
      }
    }

    // Determine plan type (could be based on user preferences, for now random)
    const planTypes = ["weight-loss", "muscle-gain", "maintenance", "keto", "vegan", "paleo"];
    const planType = planTypes[Math.floor(Math.random() * planTypes.length)];

    // Generate goals and description based on plan type
    const planDetails = {
      "weight-loss": {
        goals: "Lose 1-2 lbs per week through calorie deficit and healthy eating",
        description: "This weight loss plan focuses on nutrient-dense foods, portion control, and sustainable habits for long-term success."
      },
      "muscle-gain": {
        goals: "Gain 0.5-1 lb of muscle per week through increased protein and calorie intake",
        description: "This muscle-building plan emphasizes high-protein foods and adequate calories to support muscle growth and recovery."
      },
      "maintenance": {
        goals: "Maintain current weight while improving overall health and energy levels",
        description: "This maintenance plan provides balanced nutrition to sustain your current weight and support daily activities."
      },
      "keto": {
        goals: "Enter ketosis and maintain it for fat loss and improved mental clarity",
        description: "This ketogenic plan focuses on high-fat, moderate-protein, low-carb foods to achieve and maintain ketosis."
      },
      "vegan": {
        goals: "Maintain optimal health on a plant-based diet",
        description: "This vegan plan ensures adequate nutrition through diverse plant foods, focusing on protein, iron, and vitamin B12 sources."
      },
      "paleo": {
        goals: "Eat like our ancestors for improved health and weight management",
        description: "This paleo plan emphasizes whole foods, lean proteins, fruits, vegetables, and healthy fats while avoiding processed foods."
      }
    };

    const { goals, description } = planDetails[planType];

    // Generate sample meals
    const meals = generateSampleMeals(planType);

    // Save the diet plan
    const dietPlan = await DietPlan.create({
      userId: req.user.id,
      code,
      planType,
      goals,
      description,
      meals
    });

    res.status(201).json({ success: true, code });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

export const getDietPlanByCode = async (req, res) => {
  try {
    const { code } = req.params;

    const dietPlan = await DietPlan.findOne({ code }).populate('userId', 'name email');

    if (!dietPlan) {
      return res.status(404).json({ success: false, message: "Diet plan not found" });
    }

    res.status(200).json({ success: true, dietPlan });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

export const getUserDietPlans = async (req, res) => {
  try {
    const dietPlans = await DietPlan.find({ userId: req.user.id }).sort({ createdAt: -1 });
    res.status(200).json({ success: true, dietPlans });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

export const saveDietPlan = async (req, res) => {
  try {
    const {
      name,
      duration,
      preferences,
      totalCalories,
      nutritionalBreakdown,
      meals,
      shoppingList,
      tips,
      planType = "maintenance" // default
    } = req.body;

    // Generate a unique code
    let code;
    let isUnique = false;
    while (!isUnique) {
      code = crypto.randomBytes(4).toString('hex').toUpperCase();
      const existingPlan = await DietPlan.findOne({ code });
      if (!existingPlan) isUnique = true;
    }

    const dietPlan = await DietPlan.create({
      userId: req.user.id,
      code,
      planType, // You might want to pass this from frontend or infer it
      goals: preferences, // Mapping preferences to goals
      description: `Generated ${duration} plan for ${name}`,
      meals, // Assumes frontend sends correctly formatted meals (objects)
      generatedAt: new Date()
    });

    res.status(201).json({ success: true, _id: code, message: "Plan saved successfully" });
  } catch (error) {
    console.error("Save Plan Error:", error);
    res.status(500).json({ success: false, message: error.message });
  }
};
