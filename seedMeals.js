import mongoose from "mongoose";
import dotenv from "dotenv";
import Meal from "../models/Meal.js";
import path from "path";
import { fileURLToPath } from "url";

// Config for ES modules
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// Load env vars
dotenv.config({ path: path.join(__dirname, "../.env") });

const recipes = [
    {
        name: "Quinoa Buddha Bowl",
        image: "https://images.unsplash.com/photo-1512621776951-a57141f2eefd?w=400&h=300&fit=crop",
        calories: 420,
        time: "25 min",
        type: "lunch", // Mapped from Lunch
        ingredients: ["Quinoa", "Mixed vegetables", "Avocado", "Chickpeas", "Tahini dressing"]
    },
    {
        name: "Avocado Toast",
        image: "https://images.unsplash.com/photo-1541519227354-08fa5d50c44d?w=400&h=300&fit=crop",
        calories: 280,
        time: "10 min",
        type: "breakfast", // Mapped from Breakfast
        ingredients: ["Whole grain bread", "Avocado", "Tomatoes", "Salt & pepper"]
    },
    {
        name: "Mediterranean Salad",
        image: "https://images.unsplash.com/photo-1540189549336-e6e99c3679fe?w=400&h=300&fit=crop",
        calories: 320,
        time: "15 min",
        type: "lunch",
        ingredients: ["Lettuce", "Cucumber", "Tomatoes", "Olives", "Feta cheese", "Olive oil"]
    },
    {
        name: "Overnight Oats",
        image: "https://images.unsplash.com/photo-1517673400267-0251440c45dc?w=400&h=300&fit=crop",
        calories: 350,
        time: "5 min",
        type: "breakfast",
        ingredients: ["Rolled oats", "Milk", "Yogurt", "Chia seeds", "Fruits"]
    },
    {
        name: "Grilled Chicken Breast",
        image: "https://images.unsplash.com/photo-1532550907401-a500c9a57435?w=400&h=300&fit=crop",
        calories: 290,
        time: "25 min",
        type: "dinner",
        ingredients: ["Chicken breast", "Olive oil", "Garlic", "Herbs", "Salt & pepper"]
    },
    {
        name: "Green Smoothie Bowl",
        image: "https://images.unsplash.com/photo-1511690743698-d9d85f2fbf38?w=400&h=300&fit=crop",
        calories: 280,
        time: "10 min",
        type: "breakfast",
        ingredients: ["Spinach", "Banana", "Almond milk", "Granola", "Berries"]
    },
    {
        name: "Vegetable Stir Fry",
        image: "https://images.unsplash.com/photo-1543339308-43e59d6b73a6?w=400&h=300&fit=crop",
        calories: 310,
        time: "20 min",
        type: "dinner",
        ingredients: ["Broccoli", "Carrots", "Bell peppers", "Soy sauce", "Garlic"]
    },
    {
        name: "Protein Energy Balls",
        image: "https://images.unsplash.com/photo-1604329760661-e71dc83f8f26?w=400&h=300&fit=crop",
        calories: 150,
        time: "15 min",
        type: "snack",
        ingredients: ["Oats", "Peanut butter", "Honey", "Cocoa powder", "Chia seeds"]
    },
    {
        name: "Greek Yogurt Parfait",
        image: "https://images.unsplash.com/photo-1488477181946-6428a0291777?w=400&h=300&fit=crop",
        calories: 220,
        time: "5 min",
        type: "snack",
        ingredients: ["Greek yogurt", "Granola", "Berries", "Honey"]
    },
    {
        name: "Chickpea Power Salad",
        image: "https://th.bing.com/th/id/OIP.2C9s5EyqRqdsSZEFzLdtdAHaHa?w=181&h=181&c=7&r=0&o=7&cb=ucfimg2&dpr=1.4&pid=1.7&rm=3&ucfimg=1",
        calories: 360,
        time: "20 min",
        type: "lunch",
        ingredients: ["Chickpeas", "Spinach", "Cucumber", "Tomatoes", "Lemon dressing"]
    },
    {
        name: "Berry Smoothie",
        image: "https://www.wellplated.com/wp-content/uploads/2019/10/Best-Strawberry-Blueberry-Smoothie-recipe.jpg",
        calories: 190,
        time: "7 min",
        type: "breakfast",
        ingredients: ["Strawberries", "Blueberries", "Banana", "Almond milk"]
    },
    {
        name: "Tofu Veggie Bowl",
        image: "https://th.bing.com/th/id/OIP.XBfWVDrl-8W8HFoX4L2fiwHaJQ?w=181&h=226&c=7&r=0&o=7&cb=ucfimg2&dpr=1.4&pid=1.7&rm=3&ucfimg=1",
        calories: 330,
        time: "18 min",
        type: "lunch",
        ingredients: ["Tofu", "Mixed vegetables", "Rice", "Soy sauce"]
    },
    {
        name: "Banana Peanut Energy Shake",
        image: "https://th.bing.com/th/id/OIP.-wui0d2we32FqWqq0lnl2AHaI9?w=155&h=187&c=7&r=0&o=7&cb=ucfimg2&dpr=1.4&pid=1.7&rm=3&ucfimg=1",
        calories: 250,
        time: "5 min",
        type: "snack",
        ingredients: ["Banana", "Peanut butter", "Milk", "Honey"]
    },
    {
        name: "Salmon with Quinoa",
        image: "https://images.unsplash.com/photo-1504674900247-0877df9cc836?w=400&h=300&fit=crop",
        calories: 410,
        time: "30 min",
        type: "dinner",
        ingredients: ["Salmon", "Quinoa", "Olive oil", "Lemon", "Garlic"]
    },
    {
        name: "Veggie Omelette",
        image: "https://th.bing.com/th/id/OIP.bLq818__tZMzaI1YBreHuAHaE8?w=267&h=180&c=7&r=0&o=7&cb=ucfimg2&dpr=1.4&pid=1.7&rm=3&ucfimg=1",
        calories: 260,
        time: "12 min",
        type: "breakfast",
        ingredients: ["Eggs", "Spinach", "Bell peppers", "Onion", "Cheese"]
    },
    {
        name: "Grilled Shrimp Bowl",
        image: "https://th.bing.com/th/id/OIP.ElbIELk4YJBoWuqhyXeWXgHaHa?w=184&h=184&c=7&r=0&o=7&cb=ucfimg2&dpr=1.4&pid=1.7&rm=3&ucfimg=1",
        calories: 350,
        time: "22 min",
        type: "dinner",
        ingredients: ["Shrimp", "Mixed vegetables", "Rice", "Olive oil", "Garlic"]
    },
    {
        name: "Fruit & Nut Mix",
        image: "https://th.bing.com/th/id/OIP.BKN-FXTf10tnXP5Vy_lktAHaFj?w=270&h=202&c=7&r=0&o=7&cb=ucfimg2&dpr=1.4&pid=1.7&rm=3&ucfimg=1",
        calories: 180,
        time: "3 min",
        type: "snack",
        ingredients: ["Almonds", "Walnuts", "Dried fruits"]
    },
    {
        name: "Chicken Caesar Wrap",
        image: "https://th.bing.com/th/id/OIP.m1xDWk4v4rakb-Qyo8F65gHaLH?w=181&h=272&c=7&r=0&o=7&cb=ucfimg2&dpr=1.4&pid=1.7&rm=3&ucfimg=1",
        calories: 380,
        time: "15 min",
        type: "lunch",
        ingredients: ["Chicken", "Lettuce", "Tortilla", "Parmesan", "Caesar dressing"]
    },
    {
        name: "Chia Seed Pudding",
        image: "https://th.bing.com/th/id/OIP.M6wp5U8VwN_v5F5uom5GKQHaLH?w=181&h=332&c=7&r=0&o=7&cb=ucfimg2&dpr=1.4&pid=1.7&rm=3&ucfimg=1",
        calories: 200,
        time: "8 min",
        type: "breakfast",
        ingredients: ["Chia seeds", "Milk", "Honey", "Vanilla extract"]
    },
    {
        name: "Roasted Veggie Mix",
        image: "https://th.bing.com/th/id/OIP.jvBr3AIia0WjjkSMFXKGpwHaLD?w=181&h=271&c=7&r=0&o=7&cb=ucfimg2&dpr=1.4&pid=1.7&rm=3&ucfimg=1",
        calories: 230,
        time: "25 min",
        type: "dinner",
        ingredients: ["Broccoli", "Carrots", "Bell peppers", "Olive oil", "Salt & pepper"]
    },
    {
        name: "Dark Chocolate Almond Bites",
        image: "https://foodwithfeeling.com/wp-content/uploads/2014/09/Chocolate-Almond-Bites-9.jpg.webp",
        calories: 180,
        time: "10 min",
        type: "snack",
        ingredients: ["Dark chocolate", "Almonds", "Honey"]
    },
    {
        name: "Banana Ice Cream",
        image: "https://th.bing.com/th/id/OIP.ip2bxA6dmN5sWiYjONvoxQHaEJ?w=264&h=180&c=7&r=0&o=7&cb=ucfimg2&dpr=1.4&pid=1.7&rm=3&ucfimg=1p",
        calories: 160,
        time: "6 min",
        type: "snack",
        ingredients: ["Bananas", "Cocoa powder", "Almond milk"]
    },
    {
        name: "Oats & Honey Cookies",
        image: "https://th.bing.com/th/id/OIP.-cmWqxVulySl3_5Hb0dCCAHaEK?w=308&h=180&c=7&r=0&o=7&cb=ucfimg2&dpr=1.4&pid=1.7&rm=3&ucfimg=1",
        calories: 210,
        time: "20 min",
        type: "snack",
        ingredients: ["Oats", "Honey", "Flour", "Butter", "Eggs"]
    },
    {
        name: "Fruit Salad Bowl",
        image: "https://th.bing.com/th/id/OIP.kq4MxCqN4peY8KzUu4AmdgHaE8?w=274&h=182&c=7&r=0&o=7&cb=ucfimg2&dpr=1.4&pid=1.7&rm=3&ucfimg=1",
        calories: 140,
        time: "7 min",
        type: "snack",
        ingredients: ["Mixed fruits", "Honey", "Lemon juice"]
    },
    {
        name: "Chia Chocolate Pudding",
        image: "https://tse3.mm.bing.net/th/id/OIP.T1cvEqzuiBVaEep4rjnasAHaLG?cb=ucfimg2&ucfimg=1&rs=1&pid=ImgDetMain&o=7&rm=3",
        calories: 190,
        time: "15 min",
        type: "snack",
        ingredients: ["Chia seeds", "Cocoa powder", "Almond milk", "Honey"]
    },
    {
        name: "Apple Cinnamon Crumble",
        image: "https://th.bing.com/th/id/OIP.QfDFxseR__mcrE3j2f_5cgHaFb?w=238&h=180&c=7&r=0&o=7&cb=ucfimg2&dpr=1.4&pid=1.7&rm=3&ucfimg=1",
        calories: 230,
        time: "25 min",
        type: "snack",
        ingredients: ["Apples", "Oats", "Cinnamon", "Butter", "Honey"]
    },
    {
        name: "Blueberry Cheesecake Bites",
        image: "https://static.vecteezy.com/system/resources/previews/028/707/354/non_2x/blueberry-cheesecake-isolated-on-a-transparent-background-generative-ai-png.png",
        calories: 200,
        time: "30 min",
        type: "snack",
        ingredients: ["Blueberries", "Cream cheese", "Honey", "Crust crumbs"]
    },
    {
        name: "Protein Chocolate Mug Cake",
        image: "https://tse4.mm.bing.net/th/id/OIP.USD2QqL39_unuJB8sclWcwHaLH?cb=ucfimg2&ucfimg=1&rs=1&pid=ImgDetMain&o=7&rm=3",
        calories: 250,
        time: "3 min",
        type: "snack",
        ingredients: ["Protein powder", "Cocoa powder", "Egg", "Milk"]
    },
    {
        name: "Lentil Soup",
        image: "https://minimalistbaker.com/wp-content/uploads/2017/11/Delicious-and-EASY-Everyday-Lentil-Soup-8-wholesome-ingredients-1-pot-and-30-minutes-vegan-plantbased-dinner-lentil-recipe-glutenfree-soup-minimalistbaker-4.jpg",
        calories: 290,
        time: "10 min",
        type: "dinner",
        ingredients: ["Lentils", "Carrots", "Celery", "Onion", "Garlic", "Spices"]
    }
];

const seedMeals = async () => {
    try {
        await mongoose.connect(process.env.MONGO_URI);
        console.log("MongoDB Connected for Seeding");

        await Meal.deleteMany({}); // Clear existing meals
        console.log("Cleared existing meals");

        await Meal.insertMany(recipes);
        console.log("Seeding Success! Added " + recipes.length + " meals.");

        process.exit();
    } catch (error) {
        console.error("Seeding Error:", error);
        process.exit(1);
    }
};

seedMeals();
