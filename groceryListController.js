import GroceryList from "../models/GroceryList.js";
import MealPlan from "../models/MealPlan.js";
import crypto from "crypto";

export const createGroceryList = async (req, res) => {
  try {
    const { name, items } = req.body;

    const groceryList = await GroceryList.create({
      userId: req.user.id,
      name,
      items: items || [],
    });

    res.status(201).json({ success: true, groceryList });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

export const getGroceryLists = async (req, res) => {
  try {
    const groceryLists = await GroceryList.find({ userId: req.user.id });
    res.status(200).json({ success: true, groceryLists });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

export const getGroceryList = async (req, res) => {
  try {
    const groceryList = await GroceryList.findById(req.params.id);

    if (!groceryList) {
      return res.status(404).json({ success: false, message: "Grocery list not found" });
    }

    if (groceryList.userId.toString() !== req.user.id) {
      return res.status(403).json({ success: false, message: "Access denied" });
    }

    res.status(200).json({ success: true, groceryList });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

export const updateGroceryList = async (req, res) => {
  try {
    const { name, items } = req.body;

    const groceryList = await GroceryList.findByIdAndUpdate(
      req.params.id,
      { name, items },
      { new: true }
    );

    if (!groceryList) {
      return res.status(404).json({ success: false, message: "Grocery list not found" });
    }

    res.status(200).json({ success: true, groceryList });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

export const deleteGroceryList = async (req, res) => {
  try {
    await GroceryList.findByIdAndDelete(req.params.id);
    res.status(200).json({ success: true, message: "Grocery list deleted" });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

export const addItemToList = async (req, res) => {
  try {
    const { name, quantity, unit, checked } = req.body;

    const groceryList = await GroceryList.findById(req.params.id);

    if (!groceryList) {
      return res.status(404).json({ success: false, message: "Grocery list not found" });
    }

    groceryList.items.push({
      name,
      quantity: quantity || 1,
      unit: unit || "pieces",
      checked: checked || false,
    });

    await groceryList.save();
    res.status(200).json({ success: true, groceryList });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

export const updateItemInList = async (req, res) => {
  try {
    const { name, quantity, unit, checked } = req.body;

    const groceryList = await GroceryList.findById(req.params.id);

    if (!groceryList) {
      return res.status(404).json({ success: false, message: "Grocery list not found" });
    }

    const item = groceryList.items.id(req.params.itemId);
    if (!item) {
      return res.status(404).json({ success: false, message: "Item not found" });
    }

    item.name = name || item.name;
    item.quantity = quantity || item.quantity;
    item.unit = unit || item.unit;
    item.checked = checked !== undefined ? checked : item.checked;

    await groceryList.save();
    res.status(200).json({ success: true, groceryList });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

export const removeItemFromList = async (req, res) => {
  try {
    const groceryList = await GroceryList.findById(req.params.id);

    if (!groceryList) {
      return res.status(404).json({ success: false, message: "Grocery list not found" });
    }

    groceryList.items.pull(req.params.itemId);
    await groceryList.save();

    res.status(200).json({ success: true, groceryList });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};
